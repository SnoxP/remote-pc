/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Power, Settings, Server, Monitor, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isWaking, setIsWaking] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showSettings, setShowSettings] = useState(false);
  
  // Configurações simuladas
  const [macAddress, setMacAddress] = useState('00:1A:2B:3C:4D:5E');
  const [relayUrl, setRelayUrl] = useState('https://meu-servidor-em-casa.ngrok.io');

  const handleWakeUp = async () => {
    setIsWaking(true);
    setStatus('idle');
    
    // Simula uma chamada de rede para o servidor relay na casa do usuário
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      // Aqui seria o fetch real:
      // await fetch(`${relayUrl}/wake`, { method: 'POST', body: JSON.stringify({ mac: macAddress }) })
      setStatus('success');
    } catch (error) {
      setStatus('error');
    } finally {
      setIsWaking(false);
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col items-center justify-center p-6">
      
      {/* Header */}
      <div className="absolute top-6 w-full max-w-md flex justify-between items-center px-6">
        <div className="flex items-center gap-2 text-zinc-400">
          <Monitor size={20} />
          <span className="font-medium tracking-wider text-sm uppercase">PC Remote</span>
        </div>
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-full hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-white"
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Main Control */}
      <div className="flex flex-col items-center w-full max-w-md">
        
        <motion.div 
          className="relative flex items-center justify-center mb-12"
          animate={{ scale: isWaking ? [1, 0.95, 1] : 1 }}
          transition={{ repeat: isWaking ? Infinity : 0, duration: 1.5 }}
        >
          {/* Outer Ring */}
          <div className={`absolute w-64 h-64 rounded-full border-2 border-dashed ${isWaking ? 'border-emerald-500/50 animate-[spin_4s_linear_infinite]' : 'border-zinc-800'}`}></div>
          
          {/* Inner Glow */}
          <div className={`absolute w-48 h-48 rounded-full blur-2xl transition-all duration-700 ${isWaking ? 'bg-emerald-500/20' : status === 'success' ? 'bg-emerald-500/40' : status === 'error' ? 'bg-red-500/20' : 'bg-transparent'}`}></div>

          {/* Power Button */}
          <button
            onClick={handleWakeUp}
            disabled={isWaking}
            className={`relative z-10 w-40 h-40 rounded-full flex flex-col items-center justify-center gap-2 transition-all duration-300 shadow-2xl
              ${isWaking 
                ? 'bg-zinc-900 text-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)]' 
                : status === 'success'
                ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/30'
                : status === 'error'
                ? 'bg-zinc-800 text-red-400 border border-red-500/30'
                : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-zinc-800 hover:border-zinc-700'
              }
            `}
          >
            <Power size={48} strokeWidth={1.5} className={isWaking ? 'animate-pulse' : ''} />
            <span className="text-xs font-mono tracking-widest uppercase mt-2 opacity-70">
              {isWaking ? 'Enviando...' : 'Ligar PC'}
            </span>
          </button>
        </motion.div>

        {/* Status Message */}
        <div className="h-12 flex items-center justify-center">
          {status === 'success' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-full text-sm font-medium">
              <CheckCircle2 size={16} /> Pacote Mágico Enviado
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-full text-sm font-medium">
              <XCircle size={16} /> Falha na Conexão
            </motion.div>
          )}
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 mt-8 backdrop-blur-sm"
          >
            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Server size={16} /> Configuração do Relay
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-zinc-500 mb-1">Endereço MAC do PC</label>
                <input 
                  type="text" 
                  value={macAddress}
                  onChange={(e) => setMacAddress(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-sm font-mono text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="00:11:22:33:44:55"
                />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-zinc-500 mb-1">URL do Servidor Local (Ngrok/Cloudflare)</label>
                <input 
                  type="text" 
                  value={relayUrl}
                  onChange={(e) => setRelayUrl(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="https://..."
                />
              </div>
            </div>
            
            <p className="text-xs text-zinc-500 mt-4 leading-relaxed">
              O celular enviará um comando para esta URL. O servidor na sua casa receberá o comando e enviará o pacote Wake-on-LAN para o MAC Address configurado.
            </p>
          </motion.div>
        )}

      </div>
    </div>
  );
}
