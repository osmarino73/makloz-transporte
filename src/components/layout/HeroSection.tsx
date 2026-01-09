"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, ChevronDown, CheckCircle2, Zap, Shield, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

export function HeroSection() {
    const scrollToWizard = () => {
        const wizard = document.getElementById("wizard-section")
        if (wizard) wizard.scrollIntoView({ behavior: "smooth" })
    }

    // Floating bento box animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <section className="relative min-h-screen flex flex-col pt-24 pb-12 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-tech-grid opacity-30 z-0 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-900/10 via-transparent to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Left Content */}
                <div className="flex-1 text-center lg:text-left space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300 backdrop-blur-md"
                    >
                        <Zap className="mr-2 h-3.5 w-3.5 text-indigo-400" />
                        <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
                            Nueva Generación de IA para Transporte
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
                    >
                        Tu Cooperativa de Transporte <br />
                        <span className="text-gradient">Autónoma & Inteligente</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                    >
                        Makloz Tech transforma cooperativas tradicionales en empresas tech.
                        Ventas automáticas, control de flota predictivo y finanzas auditadas por IA.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                    >
                        <Button size="lg" className="rounded-full text-lg px-8 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 border-0 ring-1 ring-white/20" onClick={scrollToWizard}>
                            Iniciar Diagnóstico
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-full text-lg px-8 h-14 glass-card border-white/10 hover:bg-white/5 hover:text-white">
                            Agendar Demo
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-muted-foreground"
                    >
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span>Sin tarjeta de crédito</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span>Implementación en 48h</span>
                        </div>
                    </motion.div>
                </div>

                {/* Right Content - Visual Mockup */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex-1 w-full max-w-[600px] lg:max-w-none relative"
                >
                    {/* Abstract Glow Background */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none" />

                    {/* Bento Grid Concept */}
                    <div className="grid grid-cols-2 gap-4 relative z-10">

                        {/* Main Stats Card */}
                        <motion.div variants={item} className="col-span-2 glass-card rounded-2xl p-6 border border-white/10 bg-black/40">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-sm font-medium text-gray-400">Ingresos Totales (Mes)</h3>
                                    <p className="text-3xl font-bold text-white mt-1">$450.2M COP</p>
                                </div>
                                <div className="inline-flex items-center rounded-lg bg-green-500/10 px-2 py-1 text-sm font-medium text-green-400">
                                    +12.5% <TrendingUp className="ml-1 h-3 w-3" />
                                </div>
                            </div>
                            <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full w-[70%] bg-gradient-to-r from-indigo-500 to-purple-500" />
                            </div>
                        </motion.div>

                        {/* Agent Activity */}
                        <motion.div variants={item} className="col-span-1 glass-card rounded-2xl p-6 border border-white/10 bg-black/40 flex flex-col justify-between h-[180px]">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-2">
                                <Bot className="text-white h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Agente de Ventas</h4>
                                <p className="text-xs text-gray-400 mt-1">Activo • 14 Conversaciones</p>
                            </div>
                        </motion.div>

                        {/* Operation Status */}
                        <motion.div variants={item} className="col-span-1 glass-card rounded-2xl p-6 border border-white/10 bg-black/40 flex flex-col justify-between h-[180px]">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-2">
                                <Shield className="text-white h-6 w-6" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg">Control Flota</h4>
                                <p className="text-xs text-gray-400 mt-1">98% En línea • 2 Alertas</p>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-6 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce"
                onClick={scrollToWizard}
            >
                <ChevronDown className="h-6 w-6 text-muted-foreground/50 hover:text-white transition-colors" />
            </motion.div>
        </section>
    )
}
