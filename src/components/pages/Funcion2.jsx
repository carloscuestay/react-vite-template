// ============================================================
//  FUNCIÓN 2 – Módulo de carga y procesamiento de archivos
// ============================================================
import { useState, useRef } from 'react'
import { Star, Upload, FileText, X } from 'lucide-react'
// =========================================================
// INTEGRATION POINT: Subida de archivos al backend
// import http from '@/services/http.service'
// const uploadFile = (file) => {
//   const fd = new FormData()
//   fd.append('file', file)
//   return http.post('/funcion2/upload/', fd, {
//     headers: { 'Content-Type': 'multipart/form-data' }
//   })
// }
// =========================================================

export default function Funcion2() {
  const [files,    setFiles]    = useState([])
  const [dragging, setDragging] = useState(false)
  const [status,   setStatus]   = useState({})
  const inputRef = useRef(null)

  const addFiles = (newFiles) => {
    const arr = Array.from(newFiles).map(f => ({ file: f, id: crypto.randomUUID() }))
    setFiles(prev => [...prev, ...arr])
  }

  const removeFile = (id) => setFiles(f => f.filter(x => x.id !== id))

  const uploadAll = async () => {
    for (const { file, id } of files) {
      setStatus(s => ({ ...s, [id]: 'uploading' }))
      // =====================================================
      // INTEGRATION POINT: await uploadFile(file)
      // =====================================================
      await new Promise(r => setTimeout(r, 900 + Math.random() * 600))
      setStatus(s => ({ ...s, [id]: Math.random() > 0.15 ? 'done' : 'error' }))
    }
  }

  const onDrop = (e) => {
    e.preventDefault(); setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <div className="min-h-full p-6 md:p-8 max-w-3xl mx-auto">
      <header className="mb-8 flex items-center gap-3 animate-fade-in">
        <div className="rounded-xl bg-pink-100 p-3"><Star className="h-6 w-6 text-pink-600" /></div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Función 2</h1>
          <p className="text-sm text-slate-500">Carga y procesamiento de archivos</p>
        </div>
      </header>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label="Zona de carga de archivos"
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        className={`glass-card mb-5 flex flex-col items-center justify-center gap-3 p-12 cursor-pointer
          border-2 border-dashed transition-all duration-200 animate-slide-up
          ${dragging ? 'border-primary-400 bg-primary-50/60' : 'border-slate-200 hover:border-primary-300 hover:bg-slate-50/60'}`}
      >
        <Upload className={`h-10 w-10 ${dragging ? 'text-primary-500 animate-float' : 'text-slate-300'}`} />
        <div className="text-center">
          <p className="font-medium text-slate-700">Arrastra archivos aquí</p>
          <p className="text-sm text-slate-400 mt-1">o haz clic para seleccionarlos</p>
        </div>
        <input ref={inputRef} type="file" multiple className="sr-only" onChange={e => addFiles(e.target.files)} />
      </div>

      {/* Lista de archivos */}
      {files.length > 0 && (
        <div className="glass-card p-4 space-y-2 mb-4 animate-fade-in">
          {files.map(({ file, id }) => (
            <div key={id} className="flex items-center gap-3 rounded-lg bg-slate-50/70 px-4 py-2.5">
              <FileText className="h-5 w-5 text-slate-400 shrink-0" />
              <span className="flex-1 text-sm text-slate-700 truncate">{file.name}</span>
              <span className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</span>
              {status[id] === 'uploading' && <span className="text-xs text-primary-600 font-medium">Subiendo…</span>}
              {status[id] === 'done'      && <span className="text-xs text-emerald-600 font-medium">✅ Listo</span>}
              {status[id] === 'error'     && <span className="text-xs text-red-600 font-medium">❌ Error</span>}
              {!status[id] && (
                <button onClick={() => removeFile(id)} aria-label="Quitar archivo" className="text-slate-400 hover:text-red-500">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {files.length > 0 && (
        <button onClick={uploadAll} className="btn-primary">
          <Upload className="h-4 w-4" />
          Subir {files.length} archivo{files.length > 1 ? 's' : ''}
        </button>
      )}
    </div>
  )
}
