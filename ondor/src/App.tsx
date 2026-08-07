import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { AppProvider } from './context/AppContext'
import { ThemeProvider } from './context/ThemeContext'
import RequireAuth from './components/RequireAuth'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Questionnaire from './pages/Questionnaire'
import Paywall from './pages/Paywall'
import Analysis from './pages/Analysis'
import Results from './pages/Results'
import Dashboard from './pages/Dashboard'
import Exercises from './pages/Exercises'
import ExerciseDetail from './pages/ExerciseDetail'
import Nutrition from './pages/Nutrition'
import Ogtorgui from './pages/Ogtorgui'
import ChessPage from './pages/Chess'
import Leaderboard from './pages/Leaderboard'
import SeasonPass from './pages/SeasonPass'
import ParentView from './pages/ParentView'
import Progress from './pages/Progress'
import Achievements from './pages/Achievements'
import Profile from './pages/Profile'
import AvatarEditor from './pages/AvatarEditor'
import Premium from './pages/Premium'
import Admin from './pages/Admin'

function PageFade({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageFade><Landing /></PageFade>} />
        <Route path="/login" element={<PageFade><Login /></PageFade>} />
        <Route path="/register" element={<PageFade><Register /></PageFade>} />
        <Route path="/parent" element={<PageFade><ParentView /></PageFade>} />

        <Route
          path="/questionnaire"
          element={
            <RequireAuth>
              <PageFade><Questionnaire /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/paywall"
          element={
            <RequireAuth>
              <PageFade><Paywall /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/analysis"
          element={
            <RequireAuth>
              <PageFade><Analysis /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/results"
          element={
            <RequireAuth>
              <PageFade><Results /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <PageFade><Dashboard /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/exercises"
          element={
            <RequireAuth>
              <PageFade><Exercises /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/exercises/:id"
          element={
            <RequireAuth>
              <PageFade><ExerciseDetail /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/nutrition"
          element={
            <RequireAuth>
              <PageFade><Nutrition /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/ogtorgui"
          element={
            <RequireAuth>
              <PageFade><Ogtorgui /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/chess"
          element={
            <RequireAuth>
              <PageFade><ChessPage /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/leaderboard"
          element={
            <RequireAuth>
              <PageFade><Leaderboard /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/season"
          element={
            <RequireAuth>
              <PageFade><SeasonPass /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/progress"
          element={
            <RequireAuth>
              <PageFade><Progress /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/achievements"
          element={
            <RequireAuth>
              <PageFade><Achievements /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireAuth>
              <PageFade><Profile /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/avatar"
          element={
            <RequireAuth>
              <PageFade><AvatarEditor /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/premium"
          element={
            <RequireAuth>
              <PageFade><Premium /></PageFade>
            </RequireAuth>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <PageFade><Admin /></PageFade>
            </RequireAuth>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  )
}
