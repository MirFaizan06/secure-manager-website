import { useState } from 'react'
import { getStorage, ref, getDownloadURL } from 'firebase/storage'
import { app } from '../firebase'

export default function Downloads() {
  const [downloading, setDownloading] = useState(false)

  const downloadFree = async () => {
    setDownloading(true)
    try {
      const storage = getStorage(app)
      const fileRef = ref(storage, 'downloads/VaultKeeperFree.exe')
      const url = await getDownloadURL(fileRef)
      window.open(url, '_blank')
    } catch (error) {
      alert('Download failed. Please try again.')
    }
    setDownloading(false)
  }

  const downloadPro = async () => {
    setDownloading(true)
    try {
      const storage = getStorage(app)
      const fileRef = ref(storage, 'downloads/VaultKeeperPro.exe')
      const url = await getDownloadURL(fileRef)
      window.open(url, '_blank')
    } catch (error) {
      alert('Download failed. Please try again.')
    }
    setDownloading(false)
  }

  return (
    <div className="text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-center mb-12">Downloads</h1>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">VaultKeeper Free</h2>
            <p className="text-gray-300 mb-6">Get started with basic password management</p>

            <div className="space-y-3 mb-6">
              <h3 className="font-semibold">Features:</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Store up to 10 passwords</li>
                <li>• Store up to 5 documents</li>
                <li>• Encrypted storage</li>
                <li>• Simple interface</li>
              </ul>
            </div>

            <div className="space-y-2 mb-6 text-sm text-gray-400">
              <p>📦 Size: ~25 MB</p>
              <p>💻 Platform: Windows 10/11</p>
              <p>🔒 No installation required</p>
            </div>

            <button
              onClick={downloadFree}
              disabled={downloading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-3 rounded-lg font-semibold"
            >
              {downloading ? 'Downloading...' : 'Download Free'}
            </button>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-blue-600 p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">VaultKeeper Pro</h2>
            <p className="mb-6">Professional features for power users</p>

            <div className="space-y-3 mb-6">
              <h3 className="font-semibold">Pro Features:</h3>
              <ul className="space-y-2">
                <li>• Unlimited passwords & documents</li>
                <li>• Password generator</li>
                <li>• Strength indicator</li>
                <li>• 6 premium themes</li>
                <li>• Backup & restore</li>
                <li>• Categories & search</li>
                <li>• Username & notes fields</li>
                <li>• Priority support</li>
              </ul>
            </div>

            <div className="space-y-2 mb-6 text-sm">
              <p>📦 Size: ~30 MB</p>
              <p>💻 Platform: Windows 10/11</p>
              <p>🔑 License key required</p>
              <p>💰 $10 for 6 months</p>
            </div>

            <button
              onClick={downloadPro}
              disabled={downloading}
              className="w-full bg-white text-green-600 hover:bg-gray-100 disabled:bg-gray-300 px-6 py-3 rounded-lg font-semibold"
            >
              {downloading ? 'Downloading...' : 'Download Pro'}
            </button>

            <p className="text-sm mt-4 text-center">
              Need a license? <a href="/#buy" className="underline">Buy here</a>
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Installation Instructions</h2>
          <ol className="space-y-4 text-gray-300">
            <li>
              <strong className="text-white">1. Download</strong> - Click the download button above
            </li>
            <li>
              <strong className="text-white">2. Run</strong> - Double-click the downloaded .exe file
            </li>
            <li>
              <strong className="text-white">3. Allow</strong> - Click "Run anyway" if Windows Defender blocks it (common for unsigned apps)
            </li>
            <li>
              <strong className="text-white">4. For Pro</strong> - Enter your license key when prompted
            </li>
          </ol>

          <div className="mt-6 p-4 bg-yellow-600/20 border border-yellow-600/50 rounded-lg">
            <p className="text-sm">
              <strong>⚠️ Security Note:</strong> Windows may show a warning because the app is not code-signed.
              This is normal for independent software. The app is safe and does not contain malware.
            </p>
          </div>
        </div>

        <div className="mt-12 max-w-3xl mx-auto bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">System Requirements</h2>
          <ul className="space-y-2 text-gray-300">
            <li>• Windows 10 or Windows 11</li>
            <li>• 100 MB free disk space</li>
            <li>• 2 GB RAM minimum</li>
            <li>• Internet connection for Pro activation</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
