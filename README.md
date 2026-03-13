# Burner Chat

Burner Chat is a lightweight real-time chat application built with Next.js, Socket.IO, and TypeScript. The project was created to explore how modern messaging systems work internally, including WebSocket communication, event-driven networking, and room-based message routing.

The current version supports real-time messaging between multiple users in separate rooms. The long-term goal of the project is to evolve into a minimal peer-to-peer chat platform using WebRTC that can be deployed fully on Vercel.

This repository focuses on understanding the underlying technologies behind real-time applications rather than building a production-ready messaging platform.

---

# Project Overview

The application allows multiple users to connect to a server, join chat rooms, and exchange messages in real time. Messages are routed through a Socket.IO server which distributes them only to users within the same room.

The project explores several key concepts:

- Real-time communication using WebSockets
- Event-driven messaging systems
- Room-based routing
- React state synchronization
- Client-server networking models

---

# Current Features

## Real-time Messaging

Messages are transmitted instantly using WebSockets through Socket.IO.

User A → WebSocket → Server → WebSocket → User B

The server listens for message events and broadcasts them to the appropriate room.

---

## Username Support

Each message includes the sender's username.

Example:

Mashu: hello  
Alex: hi  

Messages are structured using a typed message object:

```typescript
type ChatMessage = {
  user: string
  message: string
  room: string
}
```

---

## Room-Based Messaging

Users can join different rooms and messages are scoped to those rooms.

Example server state:

Room: home  
 ├ Mashu  
 └ Alex  

Room: gaming  
 └ John  

Messages sent to a room are delivered only to users inside that room.

---

## Join Room Functionality

Users can dynamically join rooms using a join button.

The client emits an event:

```typescript
socket.emit("join-room", room)
```

The server adds the socket to the specified room:

```typescript
socket.join(room)
```

Users can also switch rooms during a session.

---

## Live Message Updates

Clients listen for incoming messages and update their interface automatically.

```typescript
socket.on("chat message", (msg) => {
  setMessages((prev) => [...prev, msg])
})
```

React state updates cause the interface to re-render when new messages arrive.

---

# System Architecture

The application currently uses a client-server architecture with WebSockets.

Browser (React / Next.js)  
        │  
        │ WebSocket (Socket.IO)  
        │  
Node.js Server  
        │  
        │ Room-based routing  
        │  
Other connected clients  

Message flow:

Client → Server → Room → Clients

The server acts as a relay that distributes messages to users within the same room.

---

# Event Flow

Socket.IO communication is event-driven.

Example flow:

Client emits message event  
        ↓  
Server receives event  
        ↓  
Server identifies target room  
        ↓  
Server broadcasts message to room  
        ↓  
Clients receive message and update UI  

---

# Client Data Flow

React manages the message state on the client.

Socket Event  
     ↓  
React useEffect  
     ↓  
Update message state  
     ↓  
Component re-render  
     ↓  
Message appears in chat interface  

---

# Current Limitations

This version is intentionally minimal and designed for experimentation.

Limitations include:

- No persistent message storage  
- Messages disappear if the server restarts  
- No authentication system  
- Usernames are not verified  
- Rooms exist only while users are connected  
- Messages are currently relayed through a server  

---

# Future Implementation

The long-term goal is to evolve the application into a peer-to-peer messaging system using WebRTC.

Instead of routing messages through a server, browsers will communicate directly with each other.

---

# Planned Architecture (Peer-to-Peer)

Future architecture:

Browser A ↔ Browser B  
       WebRTC DataChannel  

The server will only handle signaling and peer discovery.

After connection is established, communication happens directly between browsers.

---

# WebRTC Connection Flow

Browser A creates connection offer  
        ↓  
Signaling server sends offer to Browser B  
        ↓  
Browser B returns answer  
        ↓  
ICE candidates exchanged  
        ↓  
Peer-to-peer connection established  
        ↓  
Messages sent directly between browsers  

---

# Planned Features

## User Experience Improvements

- Join screen before entering chat
- Message timestamps
- Automatic scrolling when new messages appear
- Room switching feedback

---

## Real-Time Features

- Online user list
- Typing indicators
- Message delivery indicators

---

## Networking Improvements

- Peer-to-peer messaging using WebRTC
- Serverless signaling layer compatible with Vercel

---

## Persistence

Optional database integration for storing message history.

Possible technologies include:

- Redis
- PostgreSQL
- Supabase

---

# Technology Stack

Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

Realtime Layer

- Socket.IO
- WebSockets

Planned Networking Layer

- WebRTC
- RTCDataChannels
- STUN / ICE servers

Deployment Targets

- Frontend: Vercel
- Temporary server hosting: Railway or Render

---

# Running the Project

Install dependencies:

```
npm install
```

Start the development server:

```
npm run dev
```

Open the application in your browser:

```
http://localhost:3000
```

---

# Feature Progress

## Core Messaging

- [x] Real-time messaging with WebSockets
- [x] Socket.IO event-based communication
- [x] Client message state management

## User Features

- [x] Username support
- [x] Join room functionality
- [x] Room-based message routing
- [x] Switch rooms during session

## UI Improvements

- [x] Chat interface
- [x] Join button
- [ ] Join screen before entering chat
- [ ] Auto-scroll on new messages
- [ ] Message timestamps

## Realtime Features

- [ ] Online user list
- [ ] Typing indicators
- [ ] Message delivery indicators

## Architecture Improvements

- [ ] WebRTC peer-to-peer messaging
- [ ] Serverless signaling layer
- [ ] Vercel deployment compatibility

## Persistence

- [ ] Store chat history
- [ ] Database integration

---

# Development Roadmap

Short-term goals

- Improve join flow
- Add user presence indicators
- Improve chat UI

Mid-term goals

- Implement WebRTC peer-to-peer messaging
- Replace server relay with peer-to-peer data channels
- Enable deployment on Vercel

Long-term goals

- Persistent message storage
- Private rooms with invite codes
- Encrypted messaging

---

# Project Status

Stage: Prototype

Real-time messaging: Implemented  
Room system: Working  

Next milestone: WebRTC peer-to-peer messaging