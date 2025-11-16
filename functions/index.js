const { onRequest } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();

// Global instances - lazy loaded
let razorpay = null;
let sgMail = null;

function getRazorpay() {
  if (!razorpay) {
    const Razorpay = require('razorpay');
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      throw new Error('Razorpay credentials not configured');
    }

    razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret
    });
  }
  return razorpay;
}

function getSendGrid() {
  if (!sgMail) {
    sgMail = require('@sendgrid/mail');
    const apiKey = process.env.SENDGRID_API_KEY;

    if (!apiKey) {
      throw new Error('SendGrid API key not configured');
    }

    sgMail.setApiKey(apiKey);
  }
  return sgMail;
}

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
exports.createOrder = onRequest({ cors: true }, async (req, res) => {
  try {
    const { amount } = req.body // Amount in paise (₹850 = 85000 paise)

    const order = await getRazorpay().orders.create({
      amount: amount,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    })

    res.json({ orderId: order.id })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Verify payment and create license
exports.verifyPayment = onRequest({ cors: true }, async (req, res) => {
  try {
    const { orderId, paymentId, signature, name, email, country } = req.body

    // Verify signature
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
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

    // Send email with license key using SendGrid
    const msg = {
      to: email,
      from: {
        email: 'mirfaizan8803@gmail.com',
        name: 'VaultKeeper'
      },
      replyTo: 'mirfaizan8803@gmail.com',
      subject: 'Your VaultKeeper Pro License Key',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4CAF50;">Thank you for purchasing VaultKeeper Pro!</h2>
          <p>Hi ${name},</p>
          <p>Your license key is:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; text-align: center;">
            <h3 style="color: #2196F3; margin: 0; letter-spacing: 2px;">${licenseKey}</h3>
          </div>
          <p><strong>Valid until:</strong> ${expiryDate.toDateString()}</p>
          <hr style="border: 1px solid #eee;">
          <h3>How to activate:</h3>
          <ol>
            <li>Download VaultKeeper Pro from our website</li>
            <li>Run the application</li>
            <li>Enter your license key when prompted</li>
            <li>Enter your email: <strong>${email}</strong></li>
          </ol>
          <p style="background: #fff3cd; padding: 10px; border-left: 4px solid #ffc107;">
            <strong>Important:</strong> Keep this email safe. You'll need this key to activate the software.
          </p>
          <p>If you have any questions, reply to this email.</p>
          <p>Thank you for your purchase!</p>
          <p style="color: #666;">- VaultKeeper Team</p>
        </div>
      `,
      text: `Thank you for purchasing VaultKeeper Pro!

Hi ${name},

Your license key is: ${licenseKey}
Valid until: ${expiryDate.toDateString()}

How to activate:
1. Download VaultKeeper Pro from our website
2. Run the application
3. Enter your license key when prompted
4. Enter your email: ${email}

Keep this email safe. You'll need this key to activate the software.

Thank you for your purchase!
- VaultKeeper Team`
    }

    try {
      const mail = getSendGrid()
      await mail.send(msg)
      console.log('License email sent to:', email)
    } catch (emailError) {
      console.error('Failed to send email:', emailError)
      // Don't fail the entire transaction if email fails
      // License is already saved to Firestore
    }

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
exports.validate = onRequest({ cors: true }, async (req, res) => {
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
exports.activate = onRequest({ cors: true }, async (req, res) => {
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

// Process refund and deactivate license
exports.processRefund = onRequest({ cors: true }, async (req, res) => {
  try {
    const { licenseKey, email, orderId, reason } = req.body

    // Validate license exists
    const licenseDoc = await admin.firestore().collection('licenses').doc(licenseKey).get()

    if (!licenseDoc.exists) {
      return res.status(404).json({ error: 'License not found' })
    }

    const licenseData = licenseDoc.data()

    // Verify email matches
    if (licenseData.email !== email) {
      return res.status(403).json({ error: 'Email does not match license' })
    }

    // Check if already deactivated
    if (!licenseData.active) {
      return res.status(400).json({ error: 'License already deactivated' })
    }

    // Check if within 2-day refund window (48 hours)
    const purchaseDate = new Date(licenseData.purchaseDate)
    const now = new Date()
    const hoursSincePurchase = (now - purchaseDate) / (1000 * 60 * 60)

    if (hoursSincePurchase > 48) {
      return res.status(400).json({
        error: 'Refund window expired',
        message: 'Refunds are only available within 48 hours of purchase'
      })
    }

    // Deactivate the license
    await admin.firestore().collection('licenses').doc(licenseKey).update({
      active: false,
      deactivatedAt: new Date().toISOString(),
      deactivationReason: 'refund',
      refundReason: reason || 'Not specified'
    })

    // Log refund request
    await admin.firestore().collection('refunds').add({
      licenseKey: licenseKey,
      email: email,
      orderId: orderId || licenseData.orderId,
      paymentId: licenseData.paymentId,
      requestedAt: new Date().toISOString(),
      purchaseDate: licenseData.purchaseDate,
      hoursSincePurchase: hoursSincePurchase.toFixed(2),
      refundAmount: 42500, // 50% of ₹850 = ₹425 (in paise)
      originalAmount: 85000, // ₹850 in paise
      status: 'pending',
      reason: reason || 'Not specified'
    })

    // Send confirmation email
    const msg = {
      to: email,
      from: {
        email: 'mirfaizan8803@gmail.com',
        name: 'VaultKeeper'
      },
      replyTo: 'mirfaizan8803@gmail.com',
      subject: 'VaultKeeper Refund Request Received',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff9800;">Refund Request Received</h2>
          <p>Hi ${licenseData.name},</p>
          <p>We have received your refund request for VaultKeeper Pro.</p>

          <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>License Key:</strong> ${licenseKey}</p>
            <p><strong>Purchase Date:</strong> ${new Date(licenseData.purchaseDate).toLocaleString()}</p>
            <p><strong>Refund Amount:</strong> ₹425 (50% of ₹850)</p>
          </div>

          <p style="background: #fff3cd; padding: 10px; border-left: 4px solid #ffc107;">
            <strong>Important:</strong> Your license has been deactivated immediately. You will no longer have access to VaultKeeper Pro features.
          </p>

          <h3>What happens next?</h3>
          <ol>
            <li>We will review your request within 24-48 hours</li>
            <li>If approved, refund will be processed to your original payment method</li>
            <li>Processing time: 5-7 business days</li>
            <li>Credit to account: 5-10 business days (depending on your bank)</li>
          </ol>

          <p>If you have any questions, please reply to this email.</p>
          <p style="color: #666;">- VaultKeeper Team</p>
        </div>
      `,
      text: `Refund Request Received

Hi ${licenseData.name},

We have received your refund request for VaultKeeper Pro.

License Key: ${licenseKey}
Purchase Date: ${new Date(licenseData.purchaseDate).toLocaleString()}
Refund Amount: ₹425 (50% of ₹850)

IMPORTANT: Your license has been deactivated immediately. You will no longer have access to VaultKeeper Pro features.

What happens next?
1. We will review your request within 24-48 hours
2. If approved, refund will be processed to your original payment method
3. Processing time: 5-7 business days
4. Credit to account: 5-10 business days (depending on your bank)

If you have any questions, please reply to this email.

- VaultKeeper Team`
    }

    try {
      const mail = getSendGrid()
      await mail.send(msg)
      console.log('Refund confirmation email sent to:', email)
    } catch (emailError) {
      console.error('Failed to send refund confirmation email:', emailError)
    }

    res.json({
      success: true,
      message: 'Refund request processed. License deactivated.',
      refundAmount: '₹425',
      refundPercentage: '50%',
      processingTime: '5-7 business days'
    })
  } catch (error) {
    console.error('Refund processing error:', error)
    res.status(500).json({ error: error.message })
  }
})
