
import React, { useState } from 'react';
import { MFA_TOKEN } from '../constants';

interface MfaPageProps {
  username: string;
  onMfaSuccess: () => void;
}

const MfaPage: React.FC<MfaPageProps> = ({ username, onMfaSuccess }) => {
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token === MFA_TOKEN) {
      setError('');
      onMfaSuccess();
    } else {
      setError('Invalid Neural Token. Access Denied.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-blue-950/30 border border-cyan-500/20 p-8 rounded-2xl backdrop-blur-sm shadow-2xl shadow-cyan-500/10">
        <h2 className="text-3xl font-orbitron text-center text-cyan-400 mb-2">VERIFY IDENTITY</h2>
        <p className="text-center text-cyan-600 mb-8">For Operator: {username}</p>

        {/* Demo token hint */}
        <div className="bg-cyan-900/30 border border-cyan-800 text-cyan-400 text-xs rounded-lg p-3 mb-6">
            <p><strong>Demo Hint:</strong> The Neural Token is <span className="font-mono">{MFA_TOKEN}</span></p>
        </div>

        {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-4 text-center">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="token" className="block text-sm font-medium text-cyan-600 mb-2">NEURAL TOKEN</label>
            <input
              id="token"
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
              placeholder="Enter your token"
              maxLength={4}
              className="w-full p-4 text-2xl text-center tracking-[1em] bg-slate-800/50 border border-cyan-500/30 rounded-lg text-cyan-300 placeholder-cyan-700 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 focus:outline-none transition"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-transparent border-2 border-cyan-400 text-cyan-400 font-orbitron rounded-lg uppercase tracking-widest transition-all duration-300 hover:bg-cyan-400 hover:text-slate-900 hover:shadow-lg hover:shadow-cyan-400/30"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default MfaPage;
