export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      backgroundColor: 'white' 
    }}>
      {/* Navigation */}
      <nav style={{ 
        backgroundColor: 'white', 
        borderBottom: '1px solid #E5E5E5',
        padding: '16px 24px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ 
            fontSize: '24px', 
            fontWeight: 'normal', 
            color: 'black',
            textTransform: 'lowercase',
            margin: 0
          }}>
            design system builder
          </h1>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px' }}>
            🔍
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - 80px)' }}>
        {/* Left Section - Hero */}
        <div style={{
          flex: '2',
          background: 'linear-gradient(135deg, #87CEEB 0%, #B0E0E6 100%)',
          position: 'relative',
          padding: '48px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ marginBottom: '32px' }}>
            <p style={{ color: 'white', fontSize: '18px', fontWeight: 300, margin: 0 }}>
              Build your design system from a screenshot™
            </p>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              border: '4px dashed white',
              borderRadius: '12px',
              padding: '64px',
              cursor: 'pointer',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <p style={{ color: 'white', fontSize: '20px', marginBottom: '8px', margin: 0 }}>
                Drag & drop a screenshot
              </p>
              <p style={{ color: 'white', fontSize: '14px', opacity: 0.9, margin: 0 }}>
                or click to browse
              </p>
            </div>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <h1 style={{ 
              fontSize: '72px', 
              fontWeight: 300, 
              color: 'white',
              textTransform: 'lowercase',
              margin: 0
            }}>
              design system builder
            </h1>
          </div>
        </div>

        {/* Right Section - Design System */}
        <div style={{
          flex: '1',
          backgroundColor: '#FF6B35',
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '12px 24px',
            marginBottom: '24px'
          }}>
            <span style={{ color: 'black', fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase' }}>
              Ready
            </span>
          </div>
          <p style={{ color: 'white', fontSize: '20px', textAlign: 'center', marginBottom: '48px', margin: 0 }}>
            Upload a screenshot to extract your design system
          </p>
        </div>
      </div>
    </div>
  )
}

