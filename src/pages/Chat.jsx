import { useState, useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../api'

export default function Chat() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const preselectedId = params.get('user')
  const preselectedName = params.get('name')

  const [contacts, setContacts] = useState([])
  const [selectedUser, setSelectedUser] = useState(
    preselectedId ? { id: parseInt(preselectedId), full_name: preselectedName } : null
  )
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [myId, setMyId] = useState(null)
  const [unread, setUnread] = useState(0)
  const wsRef = useRef(null)
  const bottomRef = useRef(null)

  // Get current user id
  useEffect(() => {
    API.get('/api/auth/profile').then(res => setMyId(res.data.id))
  }, [])

  // Load contacts
  useEffect(() => {
    API.get('/api/chat/contacts').then(res => setContacts(res.data))
  }, [])

  // Unread count polling
  useEffect(() => {
    const interval = setInterval(() => {
      API.get('/api/chat/unread-count').then(res => setUnread(res.data.unread_count))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Load conversation history when user selected
  useEffect(() => {
    if (!selectedUser) return
    API.get(`/api/chat/conversation/${selectedUser.id}`)
      .then(res => setMessages(res.data))
  }, [selectedUser])

  // WebSocket connection
  useEffect(() => {
    if (!myId) return
    const token = localStorage.getItem('access_token')
    const ws = new WebSocket(`wss://bloodbank-backend-ep9v.onrender.com/api/chat/ws/${token}`)
    wsRef.current = ws

    ws.onmessage = (e) => {
      const msg = JSON.parse(e.data)
      setMessages(prev => {
        // avoid duplicates
        if (prev.find(m => m.id === msg.message_id)) return prev
        return [...prev, {
          id: msg.message_id,
          sender_id: msg.from_user_id,
          sender_name: msg.from_name,
          content: msg.content,
          sent_at: msg.sent_at,
        }]
      })
      // refresh contacts list
      API.get('/api/chat/contacts').then(res => setContacts(res.data))
    }

    ws.onerror = (e) => console.error('WebSocket error', e)

    return () => ws.close()
  }, [myId])

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!input.trim() || !selectedUser || !wsRef.current) return
    wsRef.current.send(JSON.stringify({
      receiver_id: selectedUser.id,
      content: input.trim(),
    }))
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage()
  }

  const selectUser = (user) => {
    setSelectedUser(user)
    setMessages([])
  }

  return (
    <div className="h-[calc(100vh-64px)] flex bg-red-50 overflow-hidden w-full">

      {/* Contacts Sidebar */}
      <div className={`${selectedUser ? 'hidden' : 'flex'} md:flex flex-col w-full md:w-72 shrink-0 bg-white border-r border-gray-100 shadow-sm`}>
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">
            💬 Messages
            {unread > 0 && (
              <span className="ml-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">{unread}</span>
            )}
          </h2>
        </div>

        {contacts.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-400 text-sm px-4 text-center">
            <div>
              <div className="text-4xl mb-2">💬</div>
              <p>No conversations yet.</p>
              <p className="mt-1">Find a donor and send them a message!</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {contacts.map(contact => (
              <button
                key={contact.id}
                onClick={() => selectUser(contact)}
                className={`w-full text-left px-4 py-4 border-b border-gray-50 hover:bg-red-50 transition ${
                  selectedUser?.id === contact.id ? 'bg-red-50 border-l-4 border-l-red-700' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-bold text-sm">
                    {contact.full_name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{contact.full_name}</div>
                    <div className="text-xs text-gray-400">{contact.blood_group}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Chat Window */}
      <div className={`${!selectedUser ? 'hidden' : 'flex'} md:flex flex-1 flex-col min-w-0`}>
        {!selectedUser ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-6xl mb-4">🩸</div>
              <p className="text-lg font-semibold">Select a conversation</p>
              <p className="text-sm mt-1">or find a donor to start chatting</p>
            </div>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3 shadow-sm">
              <button
                onClick={() => setSelectedUser(null)}
                className="md:hidden text-gray-400 hover:text-gray-600 mr-2"
              >
                ←
              </button>
              <div className="w-10 h-10 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-bold">
                {selectedUser.full_name[0].toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-gray-800">{selectedUser.full_name}</div>
                <div className="text-xs text-green-500 font-medium">Online</div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
              {messages.length === 0 && (
                <div className="text-center text-gray-400 text-sm mt-8">
                  No messages yet. Say hello! 👋
                </div>
              )}
              {messages.map((msg, i) => {
                const isMe = msg.sender_id === myId
                return (
                  <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs md:max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                      isMe
                        ? 'bg-red-700 text-white rounded-br-sm'
                        : 'bg-white text-gray-800 shadow rounded-bl-sm'
                    }`}>
                      <p>{msg.content}</p>
                      <p className={`text-xs mt-1 ${isMe ? 'text-red-200' : 'text-gray-400'}`}>
                        {new Date(msg.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                )
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="bg-white border-t border-gray-100 px-4 py-4 flex gap-3">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <button
                onClick={sendMessage}
                className="bg-red-700 text-white px-5 py-3 rounded-2xl font-bold text-sm hover:bg-red-800 transition"
              >
                Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}