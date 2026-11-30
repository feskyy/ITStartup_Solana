import { useEffect, useState } from 'react'
import {
  Activity,
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowLeftRight,
  CircleUserRound,
  LayoutDashboard,
  RefreshCw,
  Settings2,
  ShieldCheck,
  ExternalLink,
  WalletCards,
} from 'lucide-react'

import VaultActions from './components/VaultActions'
import UserPortfolio from './components/UserPortfolio'
import AdminSwap from './components/AdminSwap'
import AdminDashboard from './pages/AdminDashboard'

import { useWallet } from './hooks/useWallet'
import { useUser } from './hooks/useUser'

import {
  fetchVault,
  formatAmount,
} from './lib/vault'

import type { VaultData } from './lib/vault'

import {
  VAULT_STATE,
  explorerAddress,
} from './config/solana'

import './App.css'

type Page =
  | 'home'
  | 'deposit'
  | 'withdraw'
  | 'swap'
  | 'admin'
  | 'activity'
  | 'profile'

const pageFromHash = (): Page => {
  const value = window.location.hash.replace('#/', '')
  if (
    value === 'deposit' ||
    value === 'withdraw' ||
    value === 'swap' ||
    value === 'admin' ||
    value === 'activity' ||
    value === 'profile'
  ) return value
  return 'home'
}

function App() {
  const wallet = useWallet()
  const user = useUser(wallet.publicKey)

  const [vault, setVault] = useState<VaultData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState<Page>(pageFromHash)

  // Получение актуального состояния Vault
  async function refresh() {
    setLoading(true)
    setError('')

    try {
      setVault(await fetchVault())
    } catch (err) {
      setError(
        err instanceof Error ? err.message : String(err)
      )
    } finally {
      setLoading(false)
    }
  }

  // Обновление данных после успешной транзакции
  async function refreshAll() {
    await Promise.all([
      refresh(),
      user.refresh(),
    ])
  }

  // Загрузка данных при открытии приложения
  useEffect(() => {
    void refresh()
  }, [])

  useEffect(() => {
    const onHashChange = () => setPage(pageFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Проверка роли подключённого кошелька
  const isAdmin =
    !!vault &&
    wallet.publicKey?.toBase58() === vault.admin

  useEffect(() => {
    if (page === 'admin' && !isAdmin) {
      navigate('home')
    }
  }, [isAdmin, page])

  function navigate(next: Page) {
    window.location.hash = `/${next}`
    setPage(next)
  }

  const navItems = [
    { id: 'home' as const, label: 'Home', icon: LayoutDashboard },
    { id: 'deposit' as const, label: 'Deposit', icon: ArrowDownToLine },
    { id: 'withdraw' as const, label: 'Withdraw', icon: ArrowUpFromLine },
    ...(isAdmin ? [
      { id: 'swap' as const, label: 'Swap', icon: ArrowLeftRight },
      { id: 'admin' as const, label: 'Admin Center', icon: Settings2 },
    ] : []),
    { id: 'activity' as const, label: 'Activity', icon: Activity },
    { id: 'profile' as const, label: 'Profile', icon: CircleUserRound },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => navigate('home')} type="button">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </div>
          <div>
            <strong>Solana Vault</strong>
            <small>CLMM strategy</small>
          </div>
        </button>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                className={page === item.id ? 'active' : ''}
                onClick={() => navigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.id === 'admin' && <ShieldCheck size={14} className="admin-nav-icon" />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-wallet">
          {wallet.publicKey && vault && (
            <div className="sidebar-account">
              <div className="account-avatar">{isAdmin ? <ShieldCheck size={16} /> : <WalletCards size={16} />}</div>
              <div className="sidebar-account-text">
                <strong>{isAdmin ? 'Administrator' : 'Connected'}</strong>
                <code>{wallet.publicKey.toBase58().slice(0, 4)}...{wallet.publicKey.toBase58().slice(-4)}</code>
              </div>
            </div>
          )}
          <button
            className={`wallet-button ${wallet.connected ? 'connected' : ''}`}
            onClick={wallet.connected ? wallet.disconnect : wallet.connect}
            disabled={wallet.connecting}
            type="button"
          >
            <WalletCards size={16} />
            <span>{wallet.connecting ? 'Connecting' : wallet.connected ? 'Disconnect' : 'Connect Phantom'}</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="mobile-header">
          <button className="brand mobile-brand" onClick={() => navigate('home')} type="button">
            <div className="brand-mark"><span /><span /></div>
            <strong>Solana Vault</strong>
          </button>
          <button
            className="mobile-wallet"
            onClick={wallet.connected ? wallet.disconnect : wallet.connect}
            type="button"
          >
            <WalletCards size={17} />
          </button>
        </header>

        {wallet.error && <p className="error app-error">{wallet.error}</p>}
        {error && <p className="error app-error">{error}</p>}

        {page === 'home' && (
          <section className="screen home-screen">
            <div className="page-heading">
              <div>
                <p className="eyebrow"><span className="live-dot" />Solana Devnet</p>
                <h1>Good morning</h1>
              </div>
              <button className="refresh-button" onClick={refreshAll} disabled={loading} type="button">
                <RefreshCw size={15} className={loading ? 'spinning' : ''} />
                {loading ? 'Syncing' : 'Refresh'}
              </button>
            </div>

            {wallet.connected && user.data && (
              <UserPortfolio data={user.data} loading={user.loading} error={user.error} onRefresh={user.refresh} />
            )}

            {vault && (
              <section className="vault-summary panel">
                <div className="section-header vault-section-header">
                  <div><p className="section-kicker">Portfolio</p><h2>Vault assets</h2></div>
                  <a className="explorer-link" href={explorerAddress(VAULT_STATE)} target="_blank" rel="noreferrer">
                    Explorer <ExternalLink size={13} />
                  </a>
                </div>
                <div className="stats vault-stats">
                  {[
                    ['Vault Token A', formatAmount(vault.balanceA), 'A', 'token-a'],
                    ['Vault Token B', formatAmount(vault.balanceB), 'B', 'token-b'],
                    ['Total shares', formatAmount(vault.totalShares), 'S', 'shares'],
                    ['Share price', vault.sharePrice === null ? 'Unavailable' : vault.sharePrice.toFixed(6), '$', 'price'],
                  ].map(([label, value, icon, tone]) => (
                    <article className="metric-card" key={label as string}>
                      <div className={`metric-icon ${tone}`}>{icon}</div>
                      <div><p>{label}</p><h2>{value}</h2></div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {vault && (
              <section className="strategy-card panel">
                <div className="strategy-heading">
                  <div className="strategy-icon"><Activity size={19} /></div>
                  <div><p className="section-kicker">Raydium CLMM</p><h2>Strategy status</h2></div>
                  <span className={`status-chip ${vault.paused || vault.inMarket ? '' : 'neutral'}`}>
                    {vault.paused ? 'Paused' : vault.inMarket ? 'Position open' : 'Ready'}
                  </span>
                </div>
                <div className="status-grid">
                  <div><span>LP position</span><strong>{vault.inMarket ? 'Open' : 'Closed'}</strong></div>
                  <div><span>Accounting</span><strong>{vault.needsSync ? 'Needs sync' : 'Synced'}</strong></div>
                  <div><span>Strategy lock</span><strong>{vault.locked ? 'Locked' : 'Unlocked'}</strong></div>
                </div>
              </section>
            )}

            <section className="quick-actions">
              <button type="button" onClick={() => navigate('deposit')}><ArrowDownToLine size={20} /><span>Deposit</span></button>
              <button type="button" onClick={() => navigate('withdraw')}><ArrowUpFromLine size={20} /><span>Withdraw</span></button>
              {isAdmin && <button type="button" onClick={() => navigate('swap')}><ArrowLeftRight size={20} /><span>Swap</span></button>}
              {isAdmin && <button type="button" onClick={() => navigate('admin')}><Settings2 size={20} /><span>Admin</span></button>}
            </section>
          </section>
        )}

        {(page === 'deposit' || page === 'withdraw') &&
          wallet.publicKey && wallet.provider && vault && user.data && (
            <section className="screen form-screen">
              <VaultActions
                key={`${page}-${wallet.publicKey.toBase58()}`}
                provider={wallet.provider}
                publicKey={wallet.publicKey}
                vault={vault}
                user={user.data}
                onSuccess={refreshAll}
                initialMode={page === 'deposit' ? 'deposit' : 'withdraw'}
              />
            </section>
          )}

        {(page === 'deposit' || page === 'withdraw') &&
          (!wallet.connected || !vault) && (
            <section className="screen">
              <div className="panel empty-page">
                <WalletCards size={28} />
                <h1>{page === 'deposit' ? 'Deposit' : 'Withdraw'}</h1>
                <p>Connect your Phantom wallet to access this vault action.</p>
                <button className="primary-button" onClick={wallet.connect} disabled={wallet.connecting} type="button">
                  {wallet.connecting ? 'Connecting...' : 'Connect Phantom'}
                </button>
              </div>
            </section>
          )}

        {page === 'swap' && isAdmin && wallet.publicKey && wallet.provider && vault && (
          <section className="screen">
            <AdminSwap view="swap" provider={wallet.provider} publicKey={wallet.publicKey} vault={vault} onSuccess={refreshAll} />
          </section>
        )}

        {page === 'admin' && isAdmin && wallet.publicKey && wallet.provider && vault && (
          <section className="screen">
            <AdminDashboard provider={wallet.provider} publicKey={wallet.publicKey} vault={vault} onSuccess={refreshAll} />
          </section>
        )}

        {page === 'activity' && (
          <section className="screen">
            <div className="page-heading"><div><p className="eyebrow">Wallet history</p><h1>Activity</h1></div></div>
            <div className="panel activity-empty">
              <Activity size={28} />
              <h2>No transaction history available</h2>
              <p>This app currently does not store or index confirmed transactions. Confirmed operations appear through wallet notifications and can be viewed in Solana Explorer.</p>
            </div>
          </section>
        )}

        {page === 'profile' && (
          <section className="screen">
            <div className="page-heading"><div><p className="eyebrow">Account</p><h1>Profile</h1></div></div>
            <div className="panel profile-card">
              <div className="profile-avatar">{isAdmin ? <ShieldCheck size={26} /> : <CircleUserRound size={26} />}</div>
              <div className="profile-details">
                <p>Public address</p>
                <code>{wallet.publicKey?.toBase58() ?? 'Wallet not connected'}</code>
                <dl>
                  <div><dt>Role</dt><dd>{wallet.publicKey ? (isAdmin ? 'Administrator' : 'User') : 'Not connected'}</dd></div>
                  <div><dt>Network</dt><dd>Solana Devnet</dd></div>
                  <div><dt>Wallet</dt><dd>Phantom</dd></div>
                </dl>
              </div>
              {wallet.publicKey && (
                <div className="profile-actions">
                  <a className="secondary-button" href={`https://explorer.solana.com/address/${wallet.publicKey.toBase58()}?cluster=devnet`} target="_blank" rel="noreferrer">
                    View Explorer <ExternalLink size={14} />
                  </a>
                  <button className="disconnect-button" onClick={wallet.disconnect} type="button">Disconnect</button>
                </div>
              )}
              {!wallet.connected && (
                <button className="primary-button" onClick={wallet.connect} disabled={wallet.connecting} type="button">
                  {wallet.connecting ? 'Connecting...' : 'Connect Phantom'}
                </button>
              )}
            </div>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {navItems.map(item => {
          const Icon = item.icon
          return (
            <button key={item.id} type="button" className={page === item.id ? 'active' : ''} onClick={() => navigate(item.id)}>
              <Icon size={20} />
              <span>{item.id === 'admin' ? 'Admin' : item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default App