'use client'
import { useState } from 'react'

export default function Home() {
  const [tab, setTab] = useState('bridge')
  const [amount, setAmount] = useState('100')
  const [status, setStatus] = useState('')

  const simulate = () => {
    setStatus('Đang xử lý...')
    setTimeout(() => setStatus('Thành công! Tx: 0x' + Math.random().toString(16).slice(2, 18)), 2000)
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow p-6 w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4">Arc App Kits Demo</h1>

        <div className="flex gap-2 mb-6">
          {['bridge','swap','send'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${tab===t ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
              {t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-500">Số lượng USDC</label>
            <input type="number" value={amount} onChange={e=>setAmount(e.target.value)}
              className="w-full mt-1 border rounded-lg px-3 py-2 text-lg font-medium" />
          </div>

          {tab==='bridge' && (
            <div className="text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
              Ethereum → Arc Mainnet qua CCTP
            </div>
          )}
          {tab==='swap' && (
            <div className="text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
              USDC → ETH trên cùng chain
            </div>
          )}
          {tab==='send' && (
            <div>
              <label className="text-sm text-gray-500">Địa chỉ nhận</label>
              <input type="text" placeholder="0x..." className="w-full mt-1 border rounded-lg px-3 py-2 text-sm" />
            </div>
          )}

          <button onClick={simulate}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700">
            {tab==='bridge' ? 'Bridge' : tab==='swap' ? 'Swap' : 'Send'} {amount} USDC
          </button>

          {status && (
            <div className={`text-sm p-3 rounded-lg ${status.includes('Thành') ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
              {status}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}