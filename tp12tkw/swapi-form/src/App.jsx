import { useEffect, useMemo, useState } from 'react'

const PEOPLE_API = 'https://swapi.dev/api/people/?page=1'

export default function App() {
  const [people, setPeople] = useState([])
  const [peopleLoading, setPeopleLoading] = useState(true)
  const [peopleError, setPeopleError] = useState('')

  const [selectedPersonUrl, setSelectedPersonUrl] = useState('')
  const [person, setPerson] = useState(null)
  const [personLoading, setPersonLoading] = useState(false)
  const [personError, setPersonError] = useState('')

  const [homeworldName, setHomeworldName] = useState('')

  const [nickname, setNickname] = useState('')
  const [isFavorite, setIsFavorite] = useState(false)
  const [saved, setSaved] = useState(null)

  // Load saved ficha for selected person when selection changes
  useEffect(() => {
    if (!selectedPersonUrl) {
      setNickname('')
      setIsFavorite(false)
      setSaved(null)
      return
    }
    try {
      const allFichasRaw = localStorage.getItem('swapiFichas')
      if (allFichasRaw) {
        const allFichas = JSON.parse(allFichasRaw)
        const ficha = allFichas[selectedPersonUrl]
        if (ficha) {
          setSaved(ficha)
          if (typeof ficha.nickname === 'string') setNickname(ficha.nickname)
          if (typeof ficha.isFavorite === 'boolean') setIsFavorite(ficha.isFavorite)
        } else {
          setNickname('')
          setIsFavorite(false)
          setSaved(null)
        }
      } else {
        setNickname('')
        setIsFavorite(false)
        setSaved(null)
      }
    } catch {
      setNickname('')
      setIsFavorite(false)
      setSaved(null)
    }
  }, [selectedPersonUrl])

  // Fetch people list on mount and migrate old localStorage format
  useEffect(() => {
    // Migrate old single ficha format to new multiple fichas format
    try {
      const oldFichaRaw = localStorage.getItem('swapiFicha')
      if (oldFichaRaw && !localStorage.getItem('swapiFichas')) {
        const oldFicha = JSON.parse(oldFichaRaw)
        if (oldFicha.selectedPersonUrl) {
          const allFichas = { [oldFicha.selectedPersonUrl]: oldFicha }
          localStorage.setItem('swapiFichas', JSON.stringify(allFichas))
          localStorage.removeItem('swapiFicha')
        }
      }
    } catch {}
    
    let cancelled = false
    setPeopleLoading(true)
    setPeopleError('')
    fetch(PEOPLE_API)
      .then(r => {
        if (!r.ok) throw new Error('Network error')
        return r.json()
      })
      .then(data => {
        if (cancelled) return
        setPeople(data.results || [])
        // If we have a saved selection, keep it; otherwise select the first
        if (!selectedPersonUrl && data.results?.[0]?.url) {
          setSelectedPersonUrl(data.results[0].url)
        }
      })
      .catch(err => {
        if (cancelled) return
        setPeopleError('No se pudo cargar la lista de personajes.')
        console.error(err)
      })
      .finally(() => {
        if (cancelled) return
        setPeopleLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Fetch person details when selection changes
  useEffect(() => {
    if (!selectedPersonUrl) return
    let cancelled = false
    setPersonLoading(true)
    setPersonError('')
    setPerson(null)
    setHomeworldName('')
    fetch(selectedPersonUrl)
      .then(r => {
        if (!r.ok) throw new Error('Network error')
        return r.json()
      })
      .then(data => {
        if (cancelled) return
        setPerson(data)
      })
      .catch(err => {
        if (cancelled) return
        setPersonError('No se pudo cargar el personaje seleccionado.')
        console.error(err)
      })
      .finally(() => {
        if (cancelled) return
        setPersonLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [selectedPersonUrl])

  // Extra: fetch homeworld when person is loaded
  useEffect(() => {
    if (!person?.homeworld) return
    let cancelled = false
    fetch(person.homeworld)
      .then(r => {
        if (!r.ok) throw new Error('Network error')
        return r.json()
      })
      .then(hw => {
        if (cancelled) return
        setHomeworldName(hw.name || '')
      })
      .catch(() => {
        if (cancelled) return
        setHomeworldName('')
      })
    return () => {
      cancelled = true
    }
  }, [person])

  // Derived state: minimal preview
  const preview = useMemo(() => {
    if (!person) return null
    return {
      name: person.name,
      height: person.height,
      birth_year: person.birth_year,
    }
  }, [person])

  const nicknameError = useMemo(() => {
    if (nickname.trim().length === 0) return ''
    return nickname.trim().length < 2 ? 'Debe tener al menos 2 caracteres' : ''
  }, [nickname])

  function handleSave(e) {
    e.preventDefault()
    const ficha = {
      selectedPersonUrl,
      person: preview,
      homeworldName: homeworldName || undefined,
      nickname: nickname.trim(),
      isFavorite,
      savedAt: new Date().toISOString(),
    }
    setSaved(ficha)
    try {
      // Load all saved fichas
      const allFichasRaw = localStorage.getItem('swapiFichas')
      const allFichas = allFichasRaw ? JSON.parse(allFichasRaw) : {}
      // Save this person's ficha using their URL as the key
      allFichas[selectedPersonUrl] = ficha
      // Save all fichas back to localStorage
      localStorage.setItem('swapiFichas', JSON.stringify(allFichas))
    } catch {}
  }

  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: 16, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji"' }}>
      <h1 style={{ marginBottom: 16 }}>Ficha galáctica</h1>

      <section style={{ marginBottom: 20 }}>
        <label htmlFor="personSelect" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Personaje</label>
        {peopleLoading ? (
          <div>Loading personajes…</div>
        ) : peopleError ? (
          <div style={{ color: 'crimson' }}>{peopleError}</div>
        ) : (
          <select
            id="personSelect"
            value={selectedPersonUrl}
            onChange={(e) => setSelectedPersonUrl(e.target.value)}
            style={{ padding: '8px 10px', minWidth: 280 }}
          >
            {people.map(p => (
              <option key={p.url} value={p.url}>{p.name}</option>
            ))}
          </select>
        )}
      </section>

      <section style={{ marginBottom: 24, border: '1px solid #e5e7eb', borderRadius: 8, padding: 12 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Vista previa</div>
        {personLoading && <div>Cargando personaje…</div>}
        {personError && <div style={{ color: 'crimson' }}>{personError}</div>}
        {!personLoading && !personError && preview && (
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li><strong>name:</strong> {preview.name}</li>
            <li><strong>height:</strong> {preview.height}</li>
            <li><strong>birth_year:</strong> {preview.birth_year}</li>
            {homeworldName && <li><strong>homeworld:</strong> {homeworldName}</li>}
          </ul>
        )}
      </section>

      <form onSubmit={handleSave} style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
        <div>
          <label htmlFor="nickname" style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Apodo en tu ficha</label>
          <input
            id="nickname"
            type="text"
            value={nickname}
            onChange={e => setNickname(e.target.value)}
            placeholder="Ej: Luke crack"
            style={{ padding: '8px 10px', width: '100%', border: '1px solid #d1d5db', borderRadius: 6 }}
          />
          {nicknameError && (
            <div style={{ color: 'crimson', fontSize: 13, marginTop: 4 }}>{nicknameError}</div>
          )}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" checked={isFavorite} onChange={e => setIsFavorite(e.target.checked)} />
          ¿Es tu favorito?
        </label>

        <button
          type="submit"
          disabled={Boolean(nicknameError)}
          style={{ padding: '10px 14px', background: '#111827', color: 'white', borderRadius: 8, border: 0, cursor: 'pointer', opacity: nicknameError ? 0.6 : 1 }}
        >
          Guardar ficha
        </button>
      </form>

      {saved && (
        <section style={{ borderTop: '1px solid #e5e7eb', paddingTop: 16 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Resumen</div>
          <div style={{ marginBottom: 8 }}>
            <strong>Personaje:</strong> {saved.person?.name} {homeworldName ? `(${homeworldName})` : ''}
          </div>
          <div style={{ marginBottom: 8 }}>
            <strong>Altura:</strong> {saved.person?.height} — <strong>Nacimiento:</strong> {saved.person?.birth_year}
          </div>
          <div style={{ marginBottom: 8 }}>
            <strong>Apodo:</strong> {saved.nickname || '—'}
          </div>
          <div>
            <strong>Favorito:</strong> {saved.isFavorite ? 'Sí' : 'No'}
          </div>
        </section>
      )}
    </div>
  )
}




