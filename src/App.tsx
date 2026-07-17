import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { OnboardingWelcome } from './screens/OnboardingWelcome'
import { AuthEntry } from './screens/AuthEntry'
import { PhoneAuth } from './screens/PhoneAuth'
import { OtpVerify } from './screens/OtpVerify'
import { KycVerify } from './screens/KycVerify'
import { DiscoverHome } from './screens/DiscoverHome'
import { Marketplace } from './screens/Marketplace'
import { ListingDetail } from './screens/ListingDetail'
import { LiveShow } from './screens/LiveShow'
import { FlashSale } from './screens/FlashSale'
import { SellTab } from './screens/SellTab'
import { GoLive } from './screens/GoLive'
import { SellerDashboard } from './screens/SellerDashboard'
import { Earnings } from './screens/Earnings'
import { MyListings } from './screens/MyListings'
import { NewListing } from './screens/NewListing'
import { ShowLobby } from './screens/ShowLobby'
import { Wallet } from './screens/Wallet'
import { PaymentMethods } from './screens/PaymentMethods'
import { MyOrders } from './screens/MyOrders'
import { Notifications } from './screens/Notifications'
import { SupportChat } from './screens/SupportChat'
import { Profile } from './screens/Profile'
import { VipPlans } from './screens/VipPlans'

const SCREENS = [
  { path: '/', label: 'Onboarding', group: 'Auth' },
  { path: '/auth-entry', label: 'Auth Entry', group: 'Auth' },
  { path: '/phone-auth', label: 'Phone Auth', group: 'Auth' },
  { path: '/otp', label: 'OTP Verify', group: 'Auth' },
  { path: '/kyc', label: 'KYC Upload', group: 'Auth' },
  { path: '/discover', label: 'Discover', group: 'Core' },
  { path: '/marketplace', label: 'Marketplace', group: 'Core' },
  { path: '/listing', label: 'Listing Detail', group: 'Core' },
  { path: '/live', label: 'Live Show', group: 'Core' },
  { path: '/flash-sale', label: 'Flash Sale', group: 'Core' },
  { path: '/sell', label: 'Sell Tab', group: 'Seller' },
  { path: '/go-live', label: 'Go Live', group: 'Seller' },
  { path: '/dashboard', label: 'Dashboard', group: 'Seller' },
  { path: '/earnings', label: 'Earnings', group: 'Seller' },
  { path: '/my-listings', label: 'My Listings', group: 'Seller' },
  { path: '/new-listing', label: 'New Listing', group: 'Seller' },
  { path: '/show-lobby', label: 'Show Lobby', group: 'Seller' },
  { path: '/wallet', label: 'Wallet', group: 'Account' },
  { path: '/payment-methods', label: 'Payment Methods', group: 'Account' },
  { path: '/orders', label: 'My Orders', group: 'Account' },
  { path: '/notifications', label: 'Notifications', group: 'Account' },
  { path: '/support', label: 'Support Chat', group: 'Account' },
  { path: '/profile', label: 'Profile', group: 'Account' },
  { path: '/vip', label: 'VIP Plans', group: 'Account' },
]

const GROUPS = ['Auth', 'Core', 'Seller', 'Account']
const GROUP_COLORS: Record<string, string> = {
  Auth: '#C95A1E',
  Core: '#4A90D9',
  Seller: '#D8B46E',
  Account: '#6BC46E',
}

export default function App() {
  const location = useLocation()
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      {/* Sidebar nav */}
      <nav style={{
        width: 220, flexShrink: 0, background: '#111008', borderRight: '1px solid rgba(255,255,255,0.07)',
        padding: '24px 0', overflowY: 'auto', position: 'fixed', top: 0, bottom: 0, left: 0,
      }}>
        <div style={{ padding: '0 20px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 18, fontWeight: 700, color: '#C95A1E' }}>AuctioNin</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Design Preview</div>
        </div>
        {GROUPS.map(group => (
          <div key={group} style={{ marginTop: 20 }}>
            <div style={{ padding: '0 20px 8px', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: GROUP_COLORS[group], textTransform: 'uppercase' }}>{group}</div>
            {SCREENS.filter(s => s.group === group).map(s => (
              <Link key={s.path} to={s.path} style={{
                display: 'block', padding: '9px 20px', fontSize: 13, textDecoration: 'none',
                color: location.pathname === s.path ? '#fff' : 'rgba(255,255,255,0.5)',
                background: location.pathname === s.path ? 'rgba(201,90,30,0.15)' : 'transparent',
                borderLeft: location.pathname === s.path ? '2px solid #C95A1E' : '2px solid transparent',
                transition: 'all 0.15s',
              }}>{s.label}</Link>
            ))}
          </div>
        ))}
      </nav>

      {/* Screen preview */}
      <main style={{ marginLeft: 220, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 40 }}>
        <div style={{ boxShadow: '0 0 80px rgba(0,0,0,0.8)', borderRadius: 40, overflow: 'hidden', width: 390 }}>
          <Routes>
            <Route path="/" element={<OnboardingWelcome />} />
            <Route path="/auth-entry" element={<AuthEntry />} />
            <Route path="/phone-auth" element={<PhoneAuth />} />
            <Route path="/otp" element={<OtpVerify />} />
            <Route path="/kyc" element={<KycVerify />} />
            <Route path="/discover" element={<DiscoverHome />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/listing" element={<ListingDetail />} />
            <Route path="/live" element={<LiveShow />} />
            <Route path="/flash-sale" element={<FlashSale />} />
            <Route path="/sell" element={<SellTab />} />
            <Route path="/go-live" element={<GoLive />} />
            <Route path="/dashboard" element={<SellerDashboard />} />
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/my-listings" element={<MyListings />} />
            <Route path="/new-listing" element={<NewListing />} />
            <Route path="/show-lobby" element={<ShowLobby />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/payment-methods" element={<PaymentMethods />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/support" element={<SupportChat />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/vip" element={<VipPlans />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
