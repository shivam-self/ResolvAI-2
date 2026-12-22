/**
 * SystemHealth.jsx — Admin view of live backend status (DB, AI provider, Slack).
 * Polls /api/settings/system-health every 15 seconds.
 */

import React, { useState, useEffect } from 'react';
import { Activity, Database, Cpu, Bell, Ticket, RefreshCw } from 'lucide-react';
import { settingsApi } from '../api.js';

function StatusTile({ icon: Icon, label, ok, detail }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-neutral-300">
          <Icon className="w-4 h-4 text-neutral-400" />
          {label}
        </div>
        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${ok ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
          {ok ? 'OK' : 'Not set'}
        </span>
      </div>
      <p className="text-xs text-neutral-500 font-mono">{detail}</p>
    </div>
  );
}

export default function SystemHealth() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);
  const [checkedAt, setCheckedAt] = useState(null);

  const load = async () => {
    try {
      setHealth(await settingsApi.systemHealth());
      setError(null);
    } catch (err) {
      setError(err.message || 'Backend unreachable');
    }
    setCheckedAt(new Date());
  };

  useEffect(() => {
    load();
    const id = setInterval(load, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-[#22c55e]" /> System Health
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            {checkedAt ? `Last checked ${checkedAt.toLocaleTimeString()}` : 'Checking…'} · auto-refresh every 15s
          </p>
        </div>
        <button onClick={load} className="p-2 rounded-lg border border-white/5 text-gray-400 hover:text-white hover:bg-white/5" title="Refresh">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {error && (
        <div className="glass-card p-4 mb-5 border border-red-500/20 text-red-400 text-sm">API unreachable: {error}</div>
      )}

      {health && (
        <>
          <div className={`glass-card p-4 mb-5 text-sm font-semibold ${health.status === 'healthy' ? 'text-emerald-400' : 'text-amber-400'}`}>
            Overall: {health.status.toUpperCase()} · environment: {health.environment}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StatusTile icon={Database} label="Database" ok={health.database.ok}
              detail={`${health.database.engine} · ${health.database.latency_ms} ms`} />
            <StatusTile icon={Cpu} label="AI Provider" ok={health.ai_provider.configured}
              detail={health.ai_provider.configured ? 'Groq key configured' : 'No key — mock AI analysis in use'} />
            <StatusTile icon={Bell} label="Slack Alerts" ok={health.slack.configured}
              detail={health.slack.configured ? 'Webhook configured' : 'Optional — alerts disabled'} />
            <StatusTile icon={Ticket} label="Tickets" ok={health.tickets_total !== null}
              detail={`${health.tickets_total ?? '—'} tickets stored`} />
          </div>
        </>
      )}
    </div>
  );
}
