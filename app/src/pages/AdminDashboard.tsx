
import { useState } from 'react'
import {
  ArrowLeftRight,
  Layers,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'

import type { PublicKey } from '@solana/web3.js'
import type { PhantomProvider } from '../types/wallet'
import type { VaultData } from '../lib/vault'

import AdminSwap from '../components/AdminSwap'
import AdminPosition from '../components/AdminPosition'

import { formatAmount } from '../lib/vault'

interface Props {
  provider: PhantomProvider
  publicKey: PublicKey
  vault: VaultData
  onSuccess: () => Promise<void>
}

export default function AdminDashboard({
  provider,
  publicKey,
  vault,
  onSuccess,
}: Props) {
  const [tab, setTab] = useState<'overview' | 'swap' | 'position' | 'recovery'>('overview')

  const isAdmin =
    publicKey.toBase58() === vault.admin

  if (!isAdmin) {
    return null
  }

  return (
    <section className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div className="admin-heading">
          <ShieldCheck size={28} />
          <div>
            <p className="eyebrow">Strategy operations</p>
            <h1>Admin Center</h1>
          </div>
        </div>
        <span className="admin-role">Administrator</span>
      </div>

      <div className="admin-tabs" role="tablist">
        <button type="button" className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>Overview</button>
        <button type="button" className={tab === 'swap' ? 'active' : ''} onClick={() => setTab('swap')}><ArrowLeftRight size={15} />Swap</button>
        <button type="button" className={tab === 'position' ? 'active' : ''} onClick={() => setTab('position')}><Layers size={15} />Liquidity Position</button>
        <button type="button" className={tab === 'recovery' ? 'active' : ''} onClick={() => setTab('recovery')}><RotateCcw size={15} />Recovery</button>
      </div>

      {tab === 'overview' && (
        <>
          <div className="admin-overview-grid">
            <article className="panel admin-overview-card"><p>Vault Token A</p><h2>{formatAmount(vault.balanceA)}</h2></article>
            <article className="panel admin-overview-card"><p>Vault Token B</p><h2>{formatAmount(vault.balanceB)}</h2></article>
            <article className="panel admin-overview-card"><p>Total Shares</p><h2>{formatAmount(vault.totalShares)}</h2></article>
            <article className="panel admin-overview-card"><p>Position Status</p><h2>{vault.inMarket ? 'Open' : 'Closed'}</h2></article>
            <article className="panel admin-overview-card"><p>Accounting Status</p><h2>{vault.needsSync ? 'Needs sync' : 'Synced'}</h2></article>
            <article className="panel admin-overview-card"><p>Strategy Lock</p><h2>{vault.locked ? 'Locked' : 'Unlocked'}</h2></article>
          </div>
          <div className="admin-workflow-grid">
            <section className="panel workflow-card">
              <p className="section-kicker">Raydium Pool</p>
              <h2>CLMM strategy</h2>
              <div className="workflow-status">
                <div><span>Vault</span><strong>{vault.paused ? 'Paused' : 'Active'}</strong></div>
                <div><span>Liquidity</span><strong>{vault.inMarket ? 'In market' : 'In vault'}</strong></div>
                <div><span>Accounting</span><strong>{vault.needsSync ? 'Out of sync' : 'Synced'}</strong></div>
              </div>
            </section>
            <section className="panel workflow-card">
              <p className="section-kicker">Current Position</p>
              <h2>{vault.inMarket ? 'Active position' : 'No active position'}</h2>
              {vault.inMarket ? (
                <div className="position-range-summary">
                  <div><span>Lower tick</span><strong>{vault.tickLower}</strong></div>
                  <div><span>Upper tick</span><strong>{vault.tickUpper}</strong></div>
                </div>
              ) : (
                <p className="empty-inline">Open a liquidity position from the Liquidity Position tab.</p>
              )}
            </section>
            <section className="panel workflow-card workflow-wide">
              <p className="section-kicker">Strategy Workflow</p>
              <div className="workflow-steps">
                <div className={vault.needsSync ? 'blocked' : 'complete'}><span>1</span><strong>Sync vault</strong></div>
                <div className={vault.balanceB === 0n && !vault.inMarket ? 'blocked' : 'complete'}><span>2</span><strong>Prepare tokens</strong></div>
                <div className={vault.inMarket ? 'complete' : ''}><span>3</span><strong>Manage position</strong></div>
              </div>
            </section>
          </div>
        </>
      )}

      {tab === 'swap' && (
        <AdminSwap view="swap" provider={provider} publicKey={publicKey} vault={vault} onSuccess={onSuccess} />
      )}
      {tab === 'position' && (
        <AdminPosition provider={provider} publicKey={publicKey} vault={vault} onSuccess={onSuccess} />
      )}
      {tab === 'recovery' && (
        <AdminSwap view="recovery" provider={provider} publicKey={publicKey} vault={vault} onSuccess={onSuccess} />
      )}
    </section>
  )
}
