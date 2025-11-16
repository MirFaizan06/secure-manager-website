const functions = require('firebase-functions')
const admin = require('firebase-admin')
const Razorpay = require('razorpay')
const crypto = require('crypto')
const nodemailer = require('nodemailer')

admin.initializeApp()

const razorpay = new Razorpay({
  key_id: functions.config().razorpay.key_id,
  key_secret: functions.config().razorpay.key_secret
})

const transporter = nodemailer.createTransport({
  service: 'gmail', // or SendGrid
  auth: {
    user: functions.config().email.user,
    pass: functions.config().email.pass
  }
})

function generateLicenseKey() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const parts = []
  for (let i = 0; i < 4; i++) {
    let part = ''
    for (let j = 0; j < 4; j++) {
      part += chars[Math.floor(Math.random() * chars.length)]
    }
    parts.push(part)
  }
  return parts.join('-')
}

// Create Razorpay order
exports.createOrder = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*')

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  try {
    const { amount } = req.body // Amount in cents ($10 = 1000)

    const order = await razorpay.orders.create({
      amount: amount,
      currency: 'USD',
      receipt: `receipt_${Date.now()}`
    })

    res.json({ orderId: order.id })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Verify payment and create license
exports.verifyPayment = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*')

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  try {
    const { orderId, paymentId, signature, name, email, country } = req.body

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', functions.config().razorpay.key_secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex')

    if (generatedSignature !== signature) {
      return res.status(400).json({ error: 'Invalid signature' })
    }

    // Generate license key
    const licenseKey = generateLicenseKey()
    const purchaseDate = new Date()
    const expiryDate = new Date(purchaseDate.getTime() + 180 * 24 * 60 * 60 * 1000) // 6 months

    // Save to Firestore
    await admin.firestore().collection('licenses').doc(licenseKey).set({
      key: licenseKey,
      email: email,
      name: name,
      country: country,
      purchaseDate: purchaseDate.toISOString(),
      expiryDate: expiryDate.toISOString(),
      active: true,
      orderId: orderId,
      paymentId: paymentId
    })

    // Send email with license key
    await transporter.sendMail({
      from: 'VaultKeeper <noreply@vaultkeeper.com>',
      to: email,
      subject: 'Your VaultKeeper Pro License Key',
      html: `
        <h2>Thank you for purchasing VaultKeeper Pro!</h2>
        <p>Hi ${name},</p>
        <p>Your license key is:</p>
        <h3 style="color: green;">${licenseKey}</h3>
        <p><strong>Valid until:</strong> ${expiryDate.toDateString()}</p>
        <hr>
        <p><strong>How to activate:</strong></p>
        <ol>
          <li>Download VaultKeeper Pro from our website</li>
          <li>Run the application</li>
          <li>Enter your license key when prompted</li>
          <li>Enter your email: ${email}</li>
        </ol>
        <p>Keep this email safe. You'll need this key to activate the software.</p>
        <p>If you have any questions, reply to this email.</p>
        <p>Thank you for your purchase!</p>
        <p>- VaultKeeper Team</p>
      `
    })

    res.json({
      success: true,
      licenseKey: licenseKey,
      expiryDate: expiryDate.toISOString()
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Validate license (called by desktop app)
exports.validate = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*')

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  try {
    const { key, email } = req.body

    const doc = await admin.firestore().collection('licenses').doc(key).get()

    if (!doc.exists) {
      return res.status(404).json({ error: 'License not found' })
    }

    const data = doc.data()

    if (data.email !== email) {
      return res.status(403).json({ error: 'Email mismatch' })
    }

    if (!data.active) {
      return res.status(403).json({ error: 'License deactivated' })
    }

    if (new Date() > new Date(data.expiryDate)) {
      return res.status(403).json({ error: 'License expired' })
    }

    res.json({ valid: true, expiryDate: data.expiryDate })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Activate license (first time activation)
exports.activate = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*')

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.status(204).send('')
    return
  }

  try {
    const { key, email } = req.body

    const doc = await admin.firestore().collection('licenses').doc(key).get()

    if (!doc.exists) {
      return res.status(404).json({ error: 'Invalid license key' })
    }

    const data = doc.data()

    if (data.email !== email) {
      return res.status(403).json({ error: 'Email does not match purchase email' })
    }

    if (!data.active) {
      return res.status(403).json({ error: 'License has been deactivated' })
    }

    if (new Date() > new Date(data.expiryDate)) {
      return res.status(403).json({ error: 'License has expired' })
    }

    res.json({
      success: true,
      expiry: data.expiryDate,
      name: data.name
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})
