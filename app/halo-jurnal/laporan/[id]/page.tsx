'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  ThumbsUp,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Send,
  Loader2,
  Paperclip,
  Share2,
  Lock,
  EyeOff,
  Check,
  AlertTriangle,
  MessageSquare,
  Globe,
  FileCheck,
  Inbox,
  Sparkles,
  X,
  User,
} from 'lucide-react'
import { normalizeCategoryName } from '@/data/haloJurnalCategories'

export default function HaloJurnalLaporanDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string

  const [loading, setLoading] = useState(true)
  const [report, setReport] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [isLocalAuthor, setIsLocalAuthor] = useState(false)
  const [showChatSimulation, setShowChatSimulation] = useState(false)
  const [mobileTab, setMobileTab] = useState<'detail' | 'chat'>('detail')

  // Chat states
  const [messages, setMessages] = useState<any[]>([])
  const [showSuccessBanner, setShowSuccessBanner] = useState(false)
  const [chatMessage, setChatMessage] = useState<string>('')
  const [isSendingChat, setIsSendingChat] = useState(false)
  const [hasLiked, setHasLiked] = useState(false)
  const [isLiking, setIsLiking] = useState(false)
  const [activePhoto, setActivePhoto] = useState<string | null>(null)

  const chatEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const isNearBottomRef = useRef(true)
  const prevMessageCountRef = useRef(0)
  const hasLoadedReportRef = useRef(false)
  const seenChatIdsRef = useRef<Set<string>>(new Set())
  const hasInitializedChatRef = useRef(false)
  const audioContextRef = useRef<AudioContext | null>(null)

  // Buka suspensi Web Audio API saat ada interaksi pertama dari warga
  useEffect(() => {
    const unlockAudio = () => {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
        if (!AudioCtx) return
        if (!audioContextRef.current) {
          audioContextRef.current = new AudioCtx()
        }
        if (audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume().catch(() => {})
        }
      } catch {}
      window.removeEventListener('click', unlockAudio)
      window.removeEventListener('touchstart', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }

    window.addEventListener('click', unlockAudio)
    window.addEventListener('touchstart', unlockAudio)
    window.addEventListener('keydown', unlockAudio)

    return () => {
      window.removeEventListener('click', unlockAudio)
      window.removeEventListener('touchstart', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }
  }, [])

  // Suara notifikasi Web Audio API yang merdu dan ramah untuk warga saat pesan redaksi masuk
  const playNotificationChime = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext
      if (!AudioCtx) return
      const ctx = audioContextRef.current || new AudioCtx()
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      // Nada harmonis ramah: D5 (587.33Hz) ke A5 (880Hz)
      osc.frequency.setValueAtTime(587.33, ctx.currentTime)
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1)
      gain.gain.setValueAtTime(0.12, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35)
      osc.start()
      osc.stop(ctx.currentTime + 0.35)
    } catch {}
  }

  // Deteksi posisi scroll agar tidak mengganggu warga saat membaca riwayat lama
  const handleChatScroll = () => {
    if (!chatContainerRef.current) return
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current
    isNearBottomRef.current = scrollHeight - scrollTop - clientHeight < 100
  }

  // Menggulir hanya kontainer pesan di dalam kotak chat, BUKAN seluruh jendela browser
  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior,
      })
    }
  }

  useEffect(() => {
    const checkUser = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('halo_jurnal_current_user')
        if (stored) {
          try {
            const parsed = JSON.parse(stored)
            if (parsed && (parsed.id || parsed.email || parsed.phone || parsed.full_name)) {
              setUser(parsed)
            } else {
              setUser(null)
            }
          } catch {
            setUser(null)
          }
        } else {
          setUser(null)
        }
      }
    }
    checkUser()
    window.addEventListener('storage', checkUser)
    return () => window.removeEventListener('storage', checkUser)
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined' && (id || report)) {
      try {
        const localList = JSON.parse(localStorage.getItem('halo_jurnal_user_reports') || '[]')
        const targetId = String(report?.id || id || '').toLowerCase()
        const targetTicket = String(report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id || '').toLowerCase()

        const isOwner = Array.isArray(localList) && localList.some((r: any) => {
          if (!r) return false
          const rId = String(r.id || '').toLowerCase()
          const rTicket = String(r.nomor_tiket || r.ticket_number || r.ticketNumber || '').toLowerCase()
          return (
            (rId && (rId === targetId || rId === targetTicket)) ||
            (rTicket && (rTicket === targetTicket || rTicket === targetId))
          )
        })
        setIsLocalAuthor(isOwner)
      } catch {
        setIsLocalAuthor(false)
      }
    } else {
      setIsLocalAuthor(false)
    }
  }, [id, report, user])

  const currentUserId = user?.id
  const currentUserEmail = (user?.email || '').toLowerCase().trim()
  const currentUserPhone = (user?.phone || user?.phone_number || '').replace(/\D/g, '')

  const reportUserId = report?.user_id || report?.userId
  const reportEmail = (report?.email || report?.user_email || report?.pelapor_email || report?.pelaporEmail || '').toLowerCase().trim()
  const reportPhone = (report?.telepon || report?.phone || report?.pelaporPhone || report?.citizenPhone || '').replace(/\D/g, '')

  const normalizePhone = (p?: string) => {
    if (!p) return ''
    let cleaned = p.replace(/\D/g, '')
    if (cleaned.startsWith('62')) cleaned = '0' + cleaned.slice(2)
    return cleaned
  }
  const normUserPhone = normalizePhone(currentUserPhone)
  const normReportPhone = normalizePhone(reportPhone)

  const isUserIdMatch = Boolean(currentUserId && reportUserId && String(reportUserId) === String(currentUserId))
  const isEmailMatch = Boolean(
    currentUserEmail && reportEmail && (
      currentUserEmail === reportEmail ||
      (normUserPhone && (
        reportEmail === `${normUserPhone}@warga.jurnalwave.id` ||
        reportEmail === `62${normUserPhone.slice(1)}@warga.jurnalwave.id`
      ))
    )
  )
  const isPhoneMatch = Boolean(normUserPhone && normReportPhone && normUserPhone === normReportPhone)

  // Pengguna HANYA diizinkan mengakses chat jika terbukti sah pemilik aduan ini atau Admin Redaksi
  const isAuthor = Boolean(
    report && (
      isUserIdMatch ||
      isEmailMatch ||
      isPhoneMatch ||
      isLocalAuthor
    )
  )
  const isAdmin = Boolean(user && (user.role === 'admin' || user.email?.toLowerCase().includes('admin')))
  const canAccessChat = Boolean(isAuthor || isAdmin)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0)
      if (window.location.search.includes('sukses=1')) {
        setShowSuccessBanner(true)
        setMobileTab('chat')
      }
      if (window.location.hash === '#chat') {
        setMobileTab('chat')
      }
    }
    if (id) {
      fetchReportDetail()
    }
  }, [id])

  useEffect(() => {
    // Hanya scroll ke dasar kontainer jika user memang sedang di dasar atau baru pertama kali buka
    if (messages.length > prevMessageCountRef.current) {
      const isInitial = prevMessageCountRef.current === 0
      prevMessageCountRef.current = messages.length
      if (isInitial || isNearBottomRef.current) {
        scrollToBottom(isInitial ? 'auto' : 'smooth')
      }
    }
  }, [messages, showChatSimulation])

  const fetchChatMessages = async () => {
    const ticketNum = report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id
    if (!ticketNum) return

    let dbMessages: any[] = []
    try {
      const res = await fetch(`/api/chat?ticketNumber=${encodeURIComponent(ticketNum)}`, {
        cache: 'no-store',
      })
      const json = await res.json()
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        dbMessages = json.data.map((m: any) => ({
          id: m.id,
          sender_id: m.sender_id || m.senderId,
          sender: m.sender_name || (m.role === 'redaksi' || m.role === 'admin' ? 'Redaksi Hallo Jurnal' : 'Warga Pelapor'),
          sender_name: m.sender_name || (m.role === 'redaksi' || m.role === 'admin' ? 'Redaksi Hallo Jurnal' : 'Warga Pelapor'),
          role: m.role || 'warga',
          message: m.message,
          file_url: m.file_url || null,
          file_type: m.file_type || null,
          created_at: m.created_at,
          profiles: {
            full_name: m.sender_name,
            role: m.role,
          },
        }))
      }
    } catch (err) {
      console.warn('Gagal memuat chat dari API:', err)
    }

    const chatKey = report?.nomor_tiket || report?.ticket_number || id
    let local: any[] = []
    if (typeof window !== 'undefined') {
      local = JSON.parse(
        localStorage.getItem(`halo_jurnal_chat_${chatKey}`) ||
        localStorage.getItem(`halo_jurnal_chat_${id}`) ||
        '[]'
      )
    }

    const ticket = report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id
    const pelapor = (report as any)?.pelaporName || (report as any)?.nama_pelapor || user?.user_metadata?.full_name || 'Warga'
    const fallbackCreatedAt = report?.created_at || '2026-01-01T00:00:00.000Z'
    const initialSystemMessage = {
      id: `sys-${ticket}`,
      sender: 'Redaksi Hallo Jurnal',
      sender_name: 'Redaksi Hallo Jurnal',
      role: 'admin',
      avatar: '/logo-jurnal-wave.webp',
      message: `Halo ${pelapor}, terima kasih telah berbagi informasi ini. Ruang obrolan ini dapat Anda gunakan untuk koordinasi langsung atau menambahkan keterangan tambahan jika diperlukan.`,
      created_at: fallbackCreatedAt,
      timestamp: 'Baru saja',
      isSystem: true,
    }

    let finalMessages: any[] = []
    const messageMap = new Map<string, any>()

    // Masukkan pesan lokal terlebih dahulu
    if (Array.isArray(local)) {
      local.forEach((m: any) => {
        if (!m) return
        const key = m.id || `${m.created_at}_${m.message}`
        messageMap.set(key, m)
      })
    }

    // Gabungkan dengan pesan dari database (authoritative)
    if (Array.isArray(dbMessages)) {
      dbMessages.forEach((dbM: any) => {
        if (!dbM) return
        let matchedOldKey: string | null = null
        for (const [k, loc] of messageMap.entries()) {
          if (loc.id === dbM.id) {
            matchedOldKey = k
            break
          }
          const sameText = (loc.message || '').trim() === (dbM.message || '').trim()
          const sameSender =
            loc.sender_id === dbM.sender_id ||
            loc.senderId === dbM.sender_id ||
            loc.role === dbM.role
          const timeDiff = Math.abs(
            new Date(loc.created_at).getTime() - new Date(dbM.created_at).getTime()
          )
          if (sameText && sameSender && timeDiff < 15000) {
            matchedOldKey = k
            break
          }
        }

        if (matchedOldKey) {
          const matchedLocal = messageMap.get(matchedOldKey)
          if (matchedLocal?.file_url && !dbM.file_url) {
            dbM.file_url = matchedLocal.file_url
            dbM.file_type = matchedLocal.file_type
          }
          messageMap.delete(matchedOldKey)
        }

        const authoritativeKey = dbM.id || `${dbM.created_at}_${dbM.message}`
        messageMap.set(authoritativeKey, dbM)
      })
    }

    finalMessages = Array.from(messageMap.values())

    // Selalu sertakan pesan sambutan awal dari Redaksi di paling atas jika belum ada
    const hasWelcome = finalMessages.some((m) => m.isSystem || (m.role === 'admin' && String(m.id || '').startsWith('sys-')))
    if (!hasWelcome && report) {
      finalMessages = [initialSystemMessage, ...finalMessages]
    }

    // Urutkan pesan berdasarkan kronologi waktu dengan tie-breaker deterministik
    finalMessages.sort((a, b) => {
      const tA = new Date(a.created_at).getTime()
      const tB = new Date(b.created_at).getTime()
      if (tA !== tB) return tA - tB
      return String(a.id || '').localeCompare(String(b.id || ''))
    })

    if (typeof window !== 'undefined' && finalMessages.length > 0) {
      try {
        const serialized = JSON.stringify(finalMessages)
        if (localStorage.getItem(`halo_jurnal_chat_${chatKey}`) !== serialized) {
          localStorage.setItem(`halo_jurnal_chat_${chatKey}`, serialized)
          if (id && chatKey !== id) {
            localStorage.setItem(`halo_jurnal_chat_${id}`, serialized)
          }
        }
      } catch {}
    }

    // Periksa notifikasi suara saat ada pesan baru dari pihak redaksi / admin
    if (!hasInitializedChatRef.current) {
      // Catat pesan yang sudah ada saat halaman pertama kali dibuka
      finalMessages.forEach((m: any) => seenChatIdsRef.current.add(m.id))
      hasInitializedChatRef.current = true
    } else if (finalMessages.length > 0) {
      let hasNewRedaksiMessage = false
      finalMessages.forEach((m: any) => {
        if (!seenChatIdsRef.current.has(m.id)) {
          seenChatIdsRef.current.add(m.id)
          const isRedaksi = m.role === 'redaksi' || m.role === 'admin' || m.sender_id === 'admin-redaksi'
          if (isRedaksi) {
            hasNewRedaksiMessage = true
          }
        }
      })
      if (hasNewRedaksiMessage) {
        playNotificationChime()
      }
    }

    setMessages((prev) => {
      if (
        prev.length === finalMessages.length &&
        prev.every(
          (m, idx) =>
            m.id === finalMessages[idx]?.id &&
            m.message === finalMessages[idx]?.message &&
            m.file_url === finalMessages[idx]?.file_url
        )
      ) {
        return prev
      }
      return finalMessages
    })
  }

  // Polling chat otomatis dan sinkronisasi real-time BroadcastChannel (khusus pemilik aduan / admin, jeda saat tab tidak aktif)
  useEffect(() => {
    if (!canAccessChat) return

    fetchChatMessages()

    let broadcastChannel: BroadcastChannel | null = null
    try {
      broadcastChannel = new BroadcastChannel('jurnalwave_chat')
      broadcastChannel.onmessage = (event) => {
        if (event?.data?.type === 'chat_sent') {
          fetchChatMessages()
        }
      }
    } catch {}

    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      fetchChatMessages()
    }, 10000)

    const handleStorageChange = (e: StorageEvent) => {
      const ticketNum = report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id
      if (
        !e.key ||
        e.key === `halo_jurnal_chat_${ticketNum}` ||
        e.key === `halo_jurnal_chat_${id}`
      ) {
        fetchChatMessages()
      }
    }

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && !document.hidden) {
        fetchChatMessages()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('focus', fetchChatMessages)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('focus', fetchChatMessages)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (broadcastChannel) {
        try {
          broadcastChannel.close()
        } catch {}
      }
    }
  }, [canAccessChat, report?.id, report?.nomor_tiket, report?.ticketNumber, id])

  const fetchReportDetail = async () => {
    if (!hasLoadedReportRef.current) {
      setLoading(true)
    }
    let found: any = null

    // 1. Coba ambil langsung dari database Neon DB via API
    try {
      const res = await fetch(`/api/reports?ticket=${encodeURIComponent(id)}`, { cache: 'no-store' })
      const json = await res.json()
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        found = json.data[0]
      }
    } catch (err) {
      console.warn('Gagal fetch laporan dari API database:', err)
    }

    // 2. Jika tidak ada di DB, cari di laporan lokal warga
    if (!found && typeof window !== 'undefined') {
      try {
        const localList = JSON.parse(localStorage.getItem('halo_jurnal_user_reports') || '[]')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        found = localList.find((r: any) => r.id === id || r.ticket_number === id || r.nomor_tiket === id)
      } catch {}
    }

    if (found && typeof window !== 'undefined') {
      try {
        const overrides = JSON.parse(localStorage.getItem('halo_jurnal_status_overrides') || '{}')
        const saved = overrides[found.id] || (found.nomor_tiket ? overrides[found.nomor_tiket] : null)
        const isPub = saved?.is_public !== undefined ? Boolean(saved.is_public) : Boolean(found.is_public ?? found.isPublic)
        const acc = saved?.acc_status || found.acc_status || (isPub ? 'publik' : found.status === 'diterima' ? 'menunggu_acc' : 'privat')
        found = {
          ...found,
          status: saved?.status || found.status,
          acc_status: acc,
          is_public: isPub,
          isPublic: isPub,
          status_log: saved?.status_log || found.status_log,
        }
      } catch {}
    }

    setReport(found || null)
    const ticketKey = found?.nomor_tiket || found?.ticket_number || found?.ticketNumber || found?.id || id

    if (user?.email && ticketKey) {
      try {
        const supRes = await fetch(
          `/api/reports/support?ticket=${encodeURIComponent(ticketKey)}&email=${encodeURIComponent(user.email)}`
        )
        const supData = await supRes.json()
        if (supData.success) {
          if (typeof supData.count === 'number') {
            found.dukungan_count = supData.count
            setReport({ ...found })
          }
          setHasLiked(Boolean(supData.isSupported))
        }
      } catch {}
    } else if (typeof window !== 'undefined') {
      try {
        const storedLikes: string[] = JSON.parse(localStorage.getItem('halo_jurnal_user_likes') || '[]')
        setHasLiked(storedLikes.includes(ticketKey) || storedLikes.includes(id))
      } catch {}
    }
    setLoading(false)
    hasLoadedReportRef.current = true
  }

  const handleLike = async () => {
    if (!user) {
      alert('Silakan login terlebih dahulu untuk memberi dukungan.')
      return
    }
    if (isLiking || !report) return

    const ticketKey = report.nomor_tiket || report.ticket_number || report.ticketNumber || report.id || id
    setIsLiking(true)
    const nextLiked = !hasLiked
    setHasLiked(nextLiked)
    setReport((prev: any) => ({
      ...prev,
      dukungan_count: nextLiked
        ? (prev?.dukungan_count || 0) + 1
        : Math.max(0, (prev?.dukungan_count || 0) - 1),
    }))

    if (typeof window !== 'undefined') {
      try {
        const storedLikes: string[] = JSON.parse(
          localStorage.getItem('halo_jurnal_user_likes') || '[]'
        )
        const nextLikes = nextLiked
          ? Array.from(new Set([...storedLikes, ticketKey, id]))
          : storedLikes.filter((item) => item !== ticketKey && item !== id)
        localStorage.setItem('halo_jurnal_user_likes', JSON.stringify(nextLikes))
      } catch {}
    }

    try {
      const res = await fetch('/api/reports/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticketNumber: ticketKey,
          email: user.email,
        }),
      })
      const data = await res.json()
      if (data.success && typeof data.dukunganCount === 'number') {
        setReport((prev: any) => ({
          ...prev,
          dukungan_count: data.dukunganCount,
        }))
        setHasLiked(Boolean(data.isSupported))
      }
    } catch (err) {
      console.error('Error saving support on detail page:', err)
    } finally {
      setIsLiking(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    const activeUser = user
    if (!activeUser) {
      alert('Silakan masuk ke akun Anda terlebih dahulu untuk mengirim tanggapan.')
      return
    }

    const textMsg = (chatMessage || '').trim()
    if (!textMsg || isSendingChat) return

    // Langsung bersihkan input teks untuk pengalaman mengetik instan (0ms)
    setChatMessage('')
    setIsSendingChat(true)

    const ticketNum = report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id
    const senderDisplayName = activeUser?.user_metadata?.full_name || activeUser?.full_name || 'Warga Pelapor'

    const tempId = `temp-warga-${Date.now()}`
    const sentMsg = {
      id: tempId,
      laporan_id: id,
      sender_id: activeUser?.id || 'warga',
      sender_name: senderDisplayName,
      role: 'warga',
      message: textMsg,
      file_url: null,
      file_type: null,
      created_at: new Date().toISOString(),
      profiles: {
        full_name: senderDisplayName,
        role: 'warga',
      },
    }

    seenChatIdsRef.current.add(tempId)

    // Tampilkan pesan secara instan (optimistic UI)
    const ticket = report?.nomor_tiket || report?.ticket_number || report?.ticketNumber || id
    const pelapor = (report as any)?.pelaporName || (report as any)?.nama_pelapor || activeUser?.user_metadata?.full_name || 'Warga'
    const fallbackCreatedAt = report?.created_at || '2026-01-01T00:00:00.000Z'
    const initialSystemMessage = {
      id: `sys-${ticket}`,
      sender: 'Redaksi Hallo Jurnal',
      sender_name: 'Redaksi Hallo Jurnal',
      role: 'admin',
      avatar: '/logo-jurnal-wave.webp',
      message: `Halo ${pelapor}, terima kasih telah berbagi informasi ini. Ruang obrolan ini dapat Anda gunakan untuk koordinasi langsung atau menambahkan keterangan tambahan jika diperlukan.`,
      created_at: fallbackCreatedAt,
      timestamp: 'Baru saja',
      isSystem: true,
    }

    setMessages((prev) => {
      const hasWelcome = prev.some((m) => m.isSystem || (m.role === 'admin' && String(m.id || '').startsWith('sys-')))
      const base = !hasWelcome && report ? [initialSystemMessage, ...prev] : prev
      return [...base, sentMsg]
    })

    if (typeof window !== 'undefined') {
      try {
        const curList = JSON.parse(localStorage.getItem(`halo_jurnal_chat_${id}`) || '[]')
        const nextLocal = [...curList, sentMsg]
        localStorage.setItem(`halo_jurnal_chat_${id}`, JSON.stringify(nextLocal))
        if (report?.nomor_tiket) {
          localStorage.setItem(`halo_jurnal_chat_${report.nomor_tiket}`, JSON.stringify(nextLocal))
        }
        try {
          const bc = new BroadcastChannel('jurnalwave_chat')
          bc.postMessage({ type: 'chat_sent', ticketNumber: report?.nomor_tiket || id })
          bc.close()
        } catch {}
      } catch {}
    }

    isNearBottomRef.current = true
    setTimeout(() => scrollToBottom('smooth'), 50)

    // Kirim pesan ke API database di background
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticketNumber: ticketNum,
          message: textMsg,
          senderName: senderDisplayName,
          senderId: activeUser?.id || 'warga',
          role: 'warga',
          fileUrl: null,
          fileType: null,
        }),
      })

      if (res.ok) {
        const json = await res.json()
        if (json.success && json.data) {
          const realMsg = {
            id: json.data.id,
            ticketNumber: json.data.ticketNumber,
            sender_id: json.data.sender_id || activeUser?.id || 'warga',
            sender_name: json.data.sender_name || senderDisplayName,
            role: 'warga',
            message: json.data.message || textMsg,
            created_at: json.data.created_at || sentMsg.created_at,
            profiles: {
              full_name: json.data.sender_name || senderDisplayName,
              role: 'warga',
            },
          }
          seenChatIdsRef.current.add(realMsg.id)

          setMessages((prev) => prev.map((m) => (m.id === tempId ? realMsg : m)))

          if (typeof window !== 'undefined') {
            try {
              const curList = JSON.parse(localStorage.getItem(`halo_jurnal_chat_${id}`) || '[]')
              const updatedLocal = curList.map((m: any) => (m.id === tempId ? realMsg : m))
              localStorage.setItem(`halo_jurnal_chat_${id}`, JSON.stringify(updatedLocal))
              if (report?.nomor_tiket) {
                localStorage.setItem(`halo_jurnal_chat_${report.nomor_tiket}`, JSON.stringify(updatedLocal))
              }
            } catch {}
          }
        }
      }
    } catch (apiErr) {
      console.warn('Gagal kirim chat ke database via API:', apiErr)
    } finally {
      setIsSendingChat(false)
    }
  }

  // Format date helper matching: "4 Sep 2026, 15.31"
  const formatLogDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr)
      const dateFormatted = d.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
      const hours = String(d.getHours()).padStart(2, '0')
      const minutes = String(d.getMinutes()).padStart(2, '0')
      return `${dateFormatted}, ${hours}.${minutes}`
    } catch {
      return dateStr
    }
  }

  // Construct status timeline items (difilter dari log teknis database yang membingungkan warga)
  const getTimelineItems = () => {
    if (report?.status_log && report.status_log.length > 0) {
      // 1. Saring pesan teknis seperti perubahan visibilitas internal
      const meaningfulLogs = report.status_log.filter((log: any) => {
        if (!log.catatan) return true
        const text = log.catatan.toLowerCase()
        if (
          text.startsWith('visibilitas laporan diatur') ||
          text.includes('visibilitas diatur ke')
        ) {
          return false
        }
        return true
      })

      if (meaningfulLogs.length > 0) {
        return [...meaningfulLogs]
          .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .map((log: any) => {
            const isStory =
              (report?.jenis || '').toLowerCase() === 'inspirasi' ||
              (report?.kategori || '').toLowerCase().includes('inspirasi')

            let title = isStory ? 'Cerita Inspirasi Diterima' : 'Laporan Diterima'
            let defaultNote = isStory
              ? 'Cerita inspirasi telah masuk ke meja kurasi redaksi Hallo Jurnal.'
              : 'Laporan telah diverifikasi oleh tim Hallo Jurnal.'

            if (isStory) {
              if (log.status === 'selesai') {
                title = 'Cerita Disetujui & Tayang'
                defaultNote = 'Cerita inspirasi Anda telah disetujui oleh redaksi dan ditayangkan di Feed Inspirasi Sukabumi.'
              } else if (log.status === 'ditindaklanjuti') {
                title = '🌟 Terpilih Liputan Berita'
                defaultNote = 'Selamat! Cerita inspirasi Anda terpilih oleh redaksi untuk diangkat menjadi liputan berita resmi Jurnal Sukabumi.'
              } else if (log.status === 'diproses') {
                title = 'Kurasi & Telaah Editorial'
                defaultNote = 'Tim redaktur sedang menelaah kelayakan materi dan memvalidasi keaslian cerita inspirasi.'
              } else if (log.status === 'ditolak') {
                title = 'Tidak Lolos Kurasi'
                defaultNote = 'Cerita inspirasi belum memenuhi standar kurasi redaksi.'
              }
            } else {
              if (log.status === 'selesai') {
                title = 'Laporan Selesai Dituntaskan'
                defaultNote = 'Penanganan masalah telah dituntaskan dan dikonfirmasi selesai.'
              } else if (log.status === 'ditindaklanjuti') {
                title = 'Koordinasi Dinas Instansi'
                defaultNote = 'Laporan diteruskan ke instansi dinas berwenang untuk tindak lanjut teknis.'
              } else if (log.status === 'diproses') {
                title = 'Investigasi Lapangan'
                defaultNote = 'Tim redaksi sedang memvalidasi fakta dan menginvestigasi kondisi lapangan.'
              }
            }

            return {
              id: log.id,
              status: log.status,
              title,
              date: formatLogDate(log.created_at),
              catatan: log.catatan || defaultNote,
            }
          })
      }
    }

    // Fallback yang rapi & berbobot
    const items = []
    const createdAt = report?.created_at || new Date().toISOString()
    const isStory =
      (report?.jenis || '').toLowerCase() === 'inspirasi' ||
      (report?.kategori || '').toLowerCase().includes('inspirasi')

    if (isStory) {
      if (report?.status === 'selesai') {
        items.push({
          id: 'log-3',
          status: 'selesai',
          title: 'Cerita Disetujui & Tayang',
          date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 2).toISOString()),
          catatan: 'Cerita inspirasi Anda telah disetujui redaksi dan ditayangkan di Feed Inspirasi Sukabumi.',
        })
      }
      if (report?.status === 'selesai' || report?.status === 'ditindaklanjuti') {
        items.push({
          id: 'log-2',
          status: 'ditindaklanjuti',
          title: '🌟 Terpilih Liputan Berita',
          date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 1.5).toISOString()),
          catatan: 'Cerita inspirasi Anda terpilih oleh redaksi Jurnal Sukabumi untuk diangkat menjadi liputan berita resmi.',
        })
      }
      if (report?.status === 'selesai' || report?.status === 'ditindaklanjuti' || report?.status === 'diproses') {
        items.push({
          id: 'log-1b',
          status: 'diproses',
          title: 'Kurasi & Telaah Editorial',
          date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 1).toISOString()),
          catatan: 'Tim redaktur sedang menelaah kelayakan materi dan memvalidasi keaslian cerita inspirasi.',
        })
      }
      items.push({
        id: 'log-1',
        status: 'diterima',
        title: 'Cerita Inspirasi Diterima',
        date: formatLogDate(createdAt),
        catatan: 'Cerita inspirasi Anda berhasil diterima di meja kurasi redaksi Hallo Jurnal.',
      })
      return items
    }

    if (report?.status === 'selesai') {
      items.push({
        id: 'log-3',
        status: 'selesai',
        title: 'Laporan Selesai Dituntaskan',
        date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 3).toISOString()),
        catatan: 'Penanganan masalah telah selesai dituntaskan dan terverifikasi di lapangan.',
      })
    }
    if (report?.status === 'selesai' || report?.status === 'ditindaklanjuti') {
      items.push({
        id: 'log-2',
        status: 'ditindaklanjuti',
        title: 'Koordinasi Dinas Terkait',
        date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 2).toISOString()),
        catatan: 'Laporan diteruskan ke instansi dinas berwenang Kabupaten/Kota Sukabumi.',
      })
    }
    if (report?.status === 'selesai' || report?.status === 'ditindaklanjuti' || report?.status === 'diproses') {
      items.push({
        id: 'log-1b',
        status: 'diproses',
        title: 'Investigasi Lapangan',
        date: formatLogDate(new Date(new Date(createdAt).getTime() + 86400000 * 1).toISOString()),
        catatan: 'Tim redaksi memvalidasi bukti dan melakukan investigasi di lokasi.',
      })
    }

    items.push({
      id: 'log-1',
      status: 'diterima',
      title: 'Laporan Diterima Sistem',
      date: formatLogDate(createdAt),
      catatan: 'Laporan warga berhasil diterima dan diverifikasi dengan nomor tiket sah.',
    })

    return items
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-2 text-secondary">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
        <p className="text-xs">Memuat detail laporan...</p>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <h2 className="font-heading font-extrabold text-xl text-on-surface mb-2">
          Laporan Tidak Ditemukan
        </h2>
        <p className="text-secondary text-xs sm:text-sm mb-6">
          Laporan dengan nomor ID tersebut tidak ditemukan atau bersifat privat.
        </p>
        <Link
          href="/halo-jurnal/feed-publik"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Feed Publik</span>
        </Link>
      </div>
    )
  }

  const isInspirasi = Boolean(
    report && (
      (report.jenis || '').toLowerCase() === 'inspirasi' ||
      (report.kategori || '').toLowerCase().includes('inspirasi')
    )
  )
  const ticketDisplayId =
    report.nomor_tiket ||
    report.ticket_number ||
    (report.id && (report.id.startsWith('HJ-') || report.id.startsWith('JS-')) ? report.id : `HJ-${report.id.substring(0, 8)}`)

  return (
    <div className="max-w-container-max mx-auto px-4 sm:px-6 md:px-6 pt-6 pb-20">
      {/* Top Back Navigation */}
      <div className="mb-5">
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              router.back()
            } else {
              router.push('/halo-jurnal/feed-publik')
            }
          }}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-secondary hover:text-on-surface transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Kembali</span>
        </button>
      </div>

      {/* Banner Notifikasi & Status Peninjauan (Cukup SATU Banner Terpadu) */}
      {showSuccessBanner ? (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-950 dark:text-emerald-100 flex items-start justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-bold text-sm text-emerald-900 dark:text-emerald-200">
                  Laporan Berhasil Diterima oleh Redaksi!
                </p>
                <span className="text-[10px] font-semibold bg-emerald-600/15 dark:bg-emerald-400/20 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded">
                  Menunggu ACC Redaksi
                </span>
              </div>
              <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                Nomor Tiket: <span className="font-mono font-bold text-emerald-900 dark:text-emerald-200">#{ticketDisplayId}</span>. Laporan Anda sedang dalam antrean verifikasi oleh Tim Redaksi Hallo Jurnal sebelum diputuskan status hak tayangnya (Publik / Privat). Ruang obrolan langsung di samping telah dibuka untuk koordinasi verifikasi.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowSuccessBanner(false)}
            className="text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 p-1 cursor-pointer font-bold shrink-0"
            title="Tutup banner"
          >
            ✕
          </button>
        </div>
      ) : (
        report.is_public === false && (
          (report.acc_status === 'menunggu_acc' || (!report.acc_status && report.status === 'diterima')) ? (
            <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-amber-950 text-white border border-amber-800 flex items-start gap-3.5 shadow-md">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-xs uppercase tracking-wider text-amber-400">
                    Menunggu ACC Redaksi
                  </span>
                  <span className="text-[10px] font-semibold bg-white/10 px-2 py-0.5 rounded text-amber-200">
                    Dalam Antrean Verifikasi
                  </span>
                </div>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  Laporan Anda dengan tiket <code className="text-amber-300 font-mono font-bold">#{ticketDisplayId}</code> telah berhasil diterima sistem dan sedang dalam antrean verifikasi oleh Tim Redaksi Hallo Jurnal sebelum diputuskan status hak tayangnya (Publik / Privat).
                </p>
              </div>
            </div>
          ) : (
            <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 flex items-start gap-3.5 shadow-md">
              <Lock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-xs uppercase tracking-wider text-amber-400">
                    Laporan Bersifat Privat / Rahasia
                  </span>
                  <span className="text-[10px] font-semibold bg-white/10 px-2 py-0.5 rounded text-slate-300">
                    Disembunyikan dari Feed Publik
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Laporan ini disimpan sebagai aduan privat internal oleh Redaksi Hallo Jurnal. Hanya pemilik nomor tiket{' '}
                  <code className="text-amber-300 font-mono font-bold">#{ticketDisplayId}</code> dan admin redaksi yang
                  dapat memantau penanganan ini. Dukungan publik dinonaktifkan.
                </p>
              </div>
            </div>
          )
        )
      )}

      {/* Mobile View Switcher (Detail vs Chat) - Hanya tampil jika Pemilik Laporan / Admin */}
      {canAccessChat && (
        <div className="lg:hidden flex items-center p-1 bg-surface-container rounded-2xl mb-5 border border-outline-variant/60 sticky top-16 z-30 shadow-xs backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileTab('detail')}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer text-center ${
              mobileTab === 'detail'
                ? 'bg-surface text-primary shadow-xs'
                : 'text-secondary hover:text-on-surface'
            }`}
          >
            Detail Aduan
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileTab('chat')
              setTimeout(scrollToBottom, 150)
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center ${
              mobileTab === 'chat'
                ? 'bg-surface text-primary shadow-xs'
                : 'text-secondary hover:text-on-surface'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat Redaksi</span>
            {messages.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                {messages.length}
              </span>
            )}
          </button>
        </div>
      )}

      <div className={canAccessChat ? "grid grid-cols-1 lg:grid-cols-3 gap-8 items-start" : "max-w-3xl mx-auto"}>
        {/* Left Column: Report Details & Riwayat Status */}
        <div className={canAccessChat ? `lg:col-span-2 space-y-6 ${mobileTab === 'detail' ? 'block' : 'hidden lg:block'}` : "space-y-6"}>
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-8 shadow-xs">
            {/* 1. Foto / Video Bukti Utama (Hero Media di Paling Atas) */}
            {report.laporan_lampiran && report.laporan_lampiran.length > 0 && (
              <div className="mb-6 rounded-2xl overflow-hidden bg-black/5 dark:bg-black/30 border border-outline-variant/60">
                {report.laporan_lampiran.length === 1 ? (
                  (() => {
                    const lampiran = report.laporan_lampiran[0]
                    const isVid =
                      (lampiran.file_type && lampiran.file_type.startsWith('video/')) ||
                      lampiran.file_url?.startsWith('data:video/') ||
                      lampiran.file_url?.includes('/video/upload/') ||
                      lampiran.file_url?.endsWith('.mp4') ||
                      lampiran.file_url?.endsWith('.webm')

                    if (isVid) {
                      return (
                        <div className="aspect-video w-full bg-black relative">
                          <video
                            src={lampiran.file_url}
                            controls
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )
                    }

                    return (
                      <div
                        onClick={() => setActivePhoto(lampiran.file_url)}
                        className="group relative block w-full max-h-[460px] overflow-hidden cursor-pointer bg-slate-950 flex items-center justify-center"
                      >
                        <img
                          src={lampiran.file_url}
                          alt={report.judul}
                          className="w-full h-full max-h-[460px] object-cover sm:object-contain group-hover:scale-102 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-semibold">
                          Perbesar Gambar ↗
                        </div>
                      </div>
                    )
                  })()
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2">
                    {report.laporan_lampiran.map((lampiran: any) => {
                      const isVid =
                        (lampiran.file_type && lampiran.file_type.startsWith('video/')) ||
                        lampiran.file_url?.startsWith('data:video/') ||
                        lampiran.file_url?.includes('/video/upload/') ||
                        lampiran.file_url?.endsWith('.mp4') ||
                        lampiran.file_url?.endsWith('.webm')
                      if (isVid) {
                        return (
                          <div
                            key={lampiran.id || lampiran.file_url}
                            className="rounded-xl overflow-hidden border border-outline-variant bg-black relative block aspect-video"
                          >
                            <video
                              src={lampiran.file_url}
                              controls
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )
                      }
                      return (
                        <div
                          key={lampiran.id || lampiran.file_url}
                          onClick={() => setActivePhoto(lampiran.file_url)}
                          className="group rounded-xl overflow-hidden border border-outline-variant bg-surface-container-high relative block aspect-video cursor-pointer"
                        >
                          <img
                            src={lampiran.file_url}
                            alt="Bukti Lampiran"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-semibold">
                            Perbesar ↗
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 2. Judul Aduan */}
            <h1 className="font-heading font-bold text-lg sm:text-xl text-on-surface tracking-tight mb-2.5 capitalize leading-snug">
              {report.judul}
            </h1>

            {/* 3. Baris Meta: Anonim & Tanggal */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline-variant/60">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 shrink-0">
                  <User className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-secondary">
                  <span className="font-semibold text-on-surface">Anonim</span>
                  <span className="text-secondary/40">•</span>
                  <span>
                    Dilaporkan pada{' '}
                    {new Date(report.created_at).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>

              {report.is_public === false && (
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                      report.acc_status === 'menunggu_acc' || (!report.acc_status && report.status === 'diterima')
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-700'
                    }`}
                  >
                    {report.acc_status === 'menunggu_acc' || (!report.acc_status && report.status === 'diterima') ? (
                      <>
                        <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        <span>Menunggu ACC</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Privat</span>
                      </>
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* 4. Cerita / Deskripsi Kejadian (Mengalir Nyaman) */}
            <div className="py-6">
              <div className="space-y-3.5 text-on-surface text-sm sm:text-base leading-relaxed text-justify [text-align-last:left]">
                {report.deskripsi
                  ? report.deskripsi
                      .split(/\n+/)
                      .map((p: string) => p.trim())
                      .filter(Boolean)
                      .map((paragraf: string, idx: number) => (
                        <p key={idx} className="leading-relaxed">
                          {paragraf}
                        </p>
                      ))
                  : null}
              </div>
            </div>

            {/* 5. Bar Aksi Bawah: Dukung Laporan (Hanya untuk Laporan Publik) & Tombol Bagikan Minimalis */}
            <div className={`pt-4 border-t border-outline-variant/60 flex items-center gap-3 ${report.is_public === false ? 'justify-end' : 'justify-between'}`}>
              {report.is_public !== false && (
                <button
                  type="button"
                  onClick={handleLike}
                  disabled={isLiking}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-2xs active:scale-95 ${
                    hasLiked
                      ? 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/15'
                      : 'bg-surface hover:bg-surface-container-high border-outline-variant text-on-surface hover:text-primary hover:border-primary/40'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${hasLiked ? 'fill-current text-primary' : 'text-secondary'}`} />
                  <span>{hasLiked ? 'Didukung' : 'Dukung Laporan'} ({report.dukungan_count || 0})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: report.judul,
                      url: window.location.href,
                    })
                  } else {
                    navigator.clipboard.writeText(window.location.href)
                    alert('Tautan laporan disalin ke clipboard!')
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                title="Bagikan Laporan"
              >
                <Share2 className="w-4 h-4" />
                <span>Bagikan</span>
              </button>
            </div>

            {/* Tombol Cepat Buka Chat untuk Mobile (Hanya untuk Pemilik Laporan / Admin) */}
            {canAccessChat && (
              <div className="lg:hidden pt-4 mt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileTab('chat')
                    setTimeout(scrollToBottom, 150)
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-heading font-bold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-95 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Buka Ruang Chat Redaksi ({messages.length})</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Chat Langsung Redaksi (HANYA MUNCUL UNTUK PEMILIK LAPORAN ATAU ADMIN) */}
        {canAccessChat && (
          <div className={`lg:col-span-1 space-y-6 ${mobileTab === 'chat' ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs">
              {/* Kembali ke Detail untuk Mobile */}
              <div className="lg:hidden pb-3 mb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setMobileTab('detail')}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Lihat Detail &amp; Riwayat Aduan</span>
                </button>
              </div>

              {/* Header Chat */}
              <div className="pb-3.5 mb-4 border-b border-slate-100 dark:border-slate-800/80">
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 tracking-tight">
                  Chat Langsung
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Ruang privat pelapor &amp; redaksi
                </p>
              </div>
                {/* Message Thread (HANYA DITAMPILKAN JIKA PEMILIK LAPORAN ATAU ADMIN) */}
                <div ref={chatContainerRef} onScroll={handleChatScroll} className="space-y-4 max-h-[380px] overflow-y-auto pr-1 mb-4 overscroll-contain [scrollbar-width:thin]">
                  {messages.length > 0 ? (
                    messages.map((msg, msgIndex) => {
                      const isRedaksi =
                        msg.role === 'admin' ||
                        msg.role === 'redaksi' ||
                        msg.profiles?.role === 'admin' ||
                        msg.profiles?.role === 'redaksi' ||
                        msg.profiles?.role === 'superadmin' ||
                        msg.sender === 'Redaksi Halo Jurnal' ||
                        msg.sender === 'Redaksi Hallo Jurnal' ||
                        msg.sender_name === 'Redaksi Halo Jurnal' ||
                        msg.sender_name === 'Redaksi Hallo Jurnal' ||
                        msg.sender_name === 'Admin Redaksi' ||
                        (msg.sender_name && msg.sender_name.toLowerCase().includes('redaksi')) ||
                        msg.isSystem === true

                      // Di halaman pelapor warga:
                      // Jika dilihat oleh warga -> Pesan warga di KANAN (isMine = true), pesan redaksi di KIRI (isMine = false)
                      // Jika dilihat oleh admin redaksi -> Pesan redaksi di KANAN, pesan warga di KIRI
                      const isMine = isAdmin ? isRedaksi : !isRedaksi
                      const isAdminMsg = isRedaksi

                      const timeStr = (() => {
                        try {
                          const d = new Date(msg.created_at)
                          if (isNaN(d.getTime())) return 'Baru saja'
                          return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.')
                        } catch {
                          return 'Baru saja'
                        }
                      })()

                      return (
                        <div
                          key={msg.id || `chat-warga-${msg.created_at || 'time'}-${msgIndex}`}
                          className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                        >
                          {/* Message Header Sender (Hanya tampil untuk pesan dari Redaksi / Pelapor lain, teks 'Anda' dihilangkan) */}
                          {!isMine && (
                            <div className="flex items-center gap-1.5 mb-1 text-[11px] text-secondary">
                              {isAdminMsg ? (
                                <span className="font-bold text-primary flex items-center gap-1">
                                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                                  Redaksi Hallo Jurnal
                                </span>
                              ) : (
                                <span className="font-bold text-on-surface">
                                  {msg.profiles?.full_name || msg.sender_name || 'Warga Pelapor'}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Bubble Message */}
                          <div
                            className={`rounded-2xl px-4 py-2.5 max-w-[88%] text-xs leading-relaxed shadow-2xs ${
                              isMine
                                ? 'bg-primary text-white rounded-tr-2xs'
                                : isAdminMsg
                                ? 'bg-surface-container-low border border-outline-variant/80 text-on-surface rounded-tl-2xs'
                                : 'bg-surface-container text-on-surface rounded-tl-2xs'
                            }`}
                          >
                            <p className="whitespace-pre-line">{msg.message}</p>
                            {msg.file_url && (() => {
                              const isVid =
                                (msg.file_type && msg.file_type.startsWith('video/')) ||
                                msg.file_url.startsWith('data:video/') ||
                                msg.file_url.includes('/video/upload/') ||
                                msg.file_url.endsWith('.mp4') ||
                                msg.file_url.endsWith('.webm')
                              if (isVid) {
                                return (
                                  <div className="mt-2 rounded-lg overflow-hidden border border-outline-variant/40 bg-black max-w-xs">
                                    <video
                                      src={msg.file_url}
                                      controls
                                      className="max-h-48 w-full object-contain"
                                    />
                                  </div>
                                )
                              }
                              return (
                                <button
                                  type="button"
                                  onClick={() => setActivePhoto(msg.file_url)}
                                  className="mt-2 block rounded-lg overflow-hidden border border-outline-variant/40 hover:opacity-90 transition text-left cursor-pointer group/img relative"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={msg.file_url}
                                    alt="Lampiran chat"
                                    className="max-h-48 object-cover rounded-lg group-hover/img:scale-105 transition-transform duration-200"
                                  />
                                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition flex items-center justify-center text-white text-[11px] font-semibold">
                                    Perbesar ↗
                                  </div>
                                </button>
                              )
                            })()}

                            {/* Waktu Pesan di Sudut Kanan Bawah */}
                            <div
                              className={`text-[10px] text-right mt-1.5 font-medium select-none ${
                                isMine ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {timeStr}
                            </div>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 px-2 text-xs text-secondary">
                      <p className="text-[11px] leading-relaxed">
                        Belum ada percakapan. Kirim pesan untuk menambahkan keterangan atau bukti foto kepada tim redaksi.
                      </p>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Form Input Chat */}
                <form onSubmit={handleSendMessage}>
                  <div className="flex items-center gap-2 p-1.5 bg-surface-container-low border border-outline-variant/80 rounded-xl focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <input
                      type="text"
                      value={chatMessage ?? ''}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Ketik pesan untuk redaksi..."
                      className="flex-1 bg-transparent px-2.5 py-1 text-xs text-on-surface placeholder:text-secondary focus:outline-none"
                    />

                    <button
                      type="submit"
                      disabled={isSendingChat || !chatMessage.trim()}
                      className="p-2 rounded-lg bg-primary hover:bg-primary-dark text-white disabled:opacity-40 transition-all cursor-pointer shrink-0 shadow-2xs"
                      title="Kirim pesan"
                    >
                      {isSendingChat ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </form>
            </div>
          </div>
        )}
      </div>

      {/* Modal Lightbox Foto Resolusi Penuh */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xs cursor-pointer animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto}
              alt="Foto Bukti Diperbesar"
              className="max-h-[85vh] max-w-full w-auto rounded-xl object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-2 right-2 sm:-top-3 sm:-right-3 p-2 bg-slate-900/90 hover:bg-black text-white rounded-full shadow-lg transition cursor-pointer"
              title="Tutup foto"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
