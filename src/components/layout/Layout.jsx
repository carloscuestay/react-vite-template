// ============================================================
//  LAYOUT – Estructura base de la aplicación
// ============================================================
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar  from './Navbar'
import Sidebar from './Sidebar'

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-mesh">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(o => !o)}
        />

        <main className="flex-1 overflow-y-auto">
          {/* Watermarks de fondo */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden -z-0">
            <div className="watermark absolute top-[10%] right-[5%] text-[20rem] leading-none">⚛</div>
            <div className="watermark absolute bottom-[5%] left-[3%] text-[16rem] leading-none">&lt;/&gt;</div>
            <div className="watermark absolute top-[50%] left-[40%] text-[12rem] leading-none">λ</div>
          </div>

          <div className="relative z-10 page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
