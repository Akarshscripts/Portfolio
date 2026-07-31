// GSAP Configuration - Register all plugins at module level
// This ensures plugins are available before any component mounts

import Lenis from 'lenis'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'

// Register all GSAP plugins globally
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, useGSAP)

// const lenis
const lenis = new Lenis()

// add lenis to the scroll
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add(time => {
  lenis.raf(time * 1000)
})

// add smoothness
gsap.ticker.lagSmoothing(0)

export { gsap, ScrollTrigger, ScrambleTextPlugin, useGSAP }
