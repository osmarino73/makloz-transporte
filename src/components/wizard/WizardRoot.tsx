"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, ChevronLeft, Building2, Zap, BarChart3, Wallet, Users, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { SelectionCard } from "@/components/ui/selection-cards"
import { cn } from "@/lib/utils"
import type { WizardData, WizardStep } from "@/lib/types"

const N8N_WEBHOOK_URL = "https://worflow.giac10.com/webhook/transporte";

export function WizardRoot() {
    const wizardRef = React.useRef<HTMLDivElement>(null)
    const [step, setStep] = useState<WizardStep>("contact")
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [data, setData] = useState<WizardData>({
        name: "",
        company: "",
        email: "",
        phone: "",
        fleetSize: "",
        region: "",
        painPoints: [],
        primaryGoal: "",
        currentSoftware: "",
        budgetRange: "",
        timeline: ""
    })

    const progressMap: Record<WizardStep, number> = {
        "contact": 10,
        "profile": 30,
        "pain-points": 50,
        "goals": 70,
        "maturity": 85,
        "budget": 95
    }

    const handleNext = async () => {
        if (wizardRef.current) {
            // Scroll to wizard top with some padding, instead of page top
            const y = wizardRef.current.getBoundingClientRect().top + window.scrollY - 100
            window.scrollTo({ top: y, behavior: "smooth" })
        }

        if (step === "contact") {
            if (!data.name || !data.email) return; // Basic validation
            setStep("profile")
        } else if (step === "profile") {
            setStep("pain-points")
        } else if (step === "pain-points") {
            setStep("goals")
        } else if (step === "goals") {
            setStep("maturity")
        } else if (step === "maturity") {
            setStep("budget")
        } else if (step === "budget") {
            await handleSubmit()
        }
    }

    const handleBack = () => {
        if (step === "profile") setStep("contact")
        if (step === "pain-points") setStep("profile")
        if (step === "goals") setStep("pain-points")
        if (step === "maturity") setStep("goals")
        if (step === "budget") setStep("maturity")
    }

    const handleSubmit = async () => {
        setLoading(true)
        setError(null)

        try {
            const response = await fetch(N8N_WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...data,
                    submittedAt: new Date().toISOString(),
                    source: "Makloz Landing Wizard"
                })
            })

            if (!response.ok) throw new Error("Submission failed")

            setSuccess(true)
        } catch (err) {
            // For demo purposes, we might want to show success even if webhook fails (cors etc), 
            // but strictly we show error. 
            // Uncomment below to force success in demo:
            // setSuccess(true) 
            console.error(err)
            setError("Hubo un error al enviar tu diagnóstico. Por favor intenta de nuevo.")
        } finally {
            setLoading(false)
        }
    }

    const updateData = (key: keyof WizardData, value: any) => {
        setData(prev => ({ ...prev, [key]: value }))
    }

    const togglePainPoint = (point: string) => {
        setData(prev => {
            const exists = prev.painPoints.includes(point)
            return {
                ...prev,
                painPoints: exists
                    ? prev.painPoints.filter(p => p !== point)
                    : [...prev.painPoints, point]
            }
        })
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
                <div className="h-24 w-24 rounded-full bg-green-500/20 flex items-center justify-center mb-6 border border-green-500/50">
                    <Check className="h-12 w-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
                    ¡Diagnóstico Recibido!
                </h2>
                <p className="mt-4 text-muted-foreground max-w-md">
                    Hemos recibido tu información. Un especialista de Makloz Tech analizará tu caso y te contactará en menos de 24 horas con una propuesta de automatización.
                </p>
                <Button className="mt-8" onClick={() => window.location.reload()}>
                    Volver al inicio
                </Button>
            </div>
        )
    }

    return (
        <div ref={wizardRef} className="w-full max-w-2xl mx-auto">
            {/* Progress */}
            <div className="mb-8 space-y-2">
                <div className="flex justify-between text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    <span>Diagnóstico Inicial</span>
                    <span>{progressMap[step]}% Completado</span>
                </div>
                <Progress value={progressMap[step]} className="h-2" />
            </div>

            <Card className="glass-card border-white/10 shadow-2xl overflow-hidden relative">
                {/* Decorative background glow for the card */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] pointer-events-none" />

                <CardContent className="p-6 md:p-10 relative z-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="space-y-8"
                        >
                            {/* CONTACT STEP */}
                            {step === "contact" && (
                                <div className="space-y-4">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Comencemos tu transformación</h2>
                                        <p className="text-muted-foreground">Déjanos tus datos para generar tu reporte personalizado.</p>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Nombre Completo</Label>
                                            <Input
                                                placeholder="Ej. Carlos Rodríguez"
                                                value={data.name}
                                                onChange={e => updateData("name", e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Empresa / Cooperativa</Label>
                                            <Input
                                                placeholder="Ej. TransAndina Ltda"
                                                value={data.company}
                                                onChange={e => updateData("company", e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label>Correo Corporativo</Label>
                                            <Input
                                                type="email"
                                                placeholder="gerencia@transandina.com"
                                                value={data.email}
                                                onChange={e => updateData("email", e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Teléfono / WhatsApp</Label>
                                            <Input
                                                placeholder="+57 300 123 4567"
                                                value={data.phone}
                                                onChange={e => updateData("phone", e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* PROFILE STEP */}
                            {step === "profile" && (
                                <div className="space-y-6">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Perfil Operativo</h2>
                                        <p className="text-muted-foreground">Ayúdanos a entender el tamaño de tu operación.</p>
                                    </div>
                                    <div className="space-y-4">
                                        <Label>Tamaño de la flota</Label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {["1-20 Vehículos", "21-50 Vehículos", "51-100 Vehículos", "+100 Vehículos"].map(opt => (
                                                <SelectionCard
                                                    key={opt}
                                                    selected={data.fleetSize === opt}
                                                    onClick={() => updateData("fleetSize", opt)}
                                                    label={opt}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <Label>Región Principal de Operación</Label>
                                        <Input
                                            placeholder="Ej. Antioquia, Cundinamarca..."
                                            value={data.region}
                                            onChange={e => updateData("region", e.target.value)}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* PAIN POINTS STEP */}
                            {step === "pain-points" && (
                                <div className="space-y-6">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Desafíos actuales</h2>
                                        <p className="text-muted-foreground">Selecciona los problemas que más te afectan (Múltiples).</p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        {[
                                            { id: "manual", label: "Procesos Manuales", desc: "Uso excesivo de papel y llamadas.", icon: <LayoutDashboard /> },
                                            { id: "sales", label: "Pérdida de Ventas", desc: "Clientes no pueden comprar online fácilmente.", icon: <Zap /> },
                                            { id: "costs", label: "Descontrol de Costos", desc: "No hay trazabilidad clara de gastos.", icon: <Wallet /> },
                                            { id: "info", label: "Información Dispersa", desc: "Datos en diferentes Excel o cuadernos.", icon: <BarChart3 /> },
                                        ].map(item => (
                                            <SelectionCard
                                                key={item.id}
                                                selected={data.painPoints.includes(item.id)}
                                                onClick={() => togglePainPoint(item.id)}
                                                label={item.label}
                                                description={item.desc}
                                                icon={item.icon}
                                                variant="checkbox" // Visual fix needed inside component to support checkbox style if strict, but radio style works UI-wise
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* GOALS STEP */}
                            {step === "goals" && (
                                <div className="space-y-6">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Tu Prioridad #1</h2>
                                        <p className="text-muted-foreground">¿Qué buscas lograr con la automatización?</p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        {[
                                            "Reducir costos operativos",
                                            "Aumentar ventas de pasajes",
                                            "Mejorar control y auditoría",
                                            "Modernizar la imagen de la empresa"
                                        ].map(opt => (
                                            <SelectionCard
                                                key={opt}
                                                selected={data.primaryGoal === opt}
                                                onClick={() => updateData("primaryGoal", opt)}
                                                label={opt}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* MATURITY STEP */}
                            {step === "maturity" && (
                                <div className="space-y-6">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Madurez Digital</h2>
                                        <p className="text-muted-foreground">¿Cómo gestionas tu operación actualmente?</p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        {[
                                            "Todo en papel y cuadernos",
                                            "Excel y hojas de cálculo",
                                            "Software antiguo / Legacy",
                                            "Múltiples sistemas desconectados"
                                        ].map(opt => (
                                            <SelectionCard
                                                key={opt}
                                                selected={data.currentSoftware === opt}
                                                onClick={() => updateData("currentSoftware", opt)}
                                                label={opt}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* BUDGET STEP */}
                            {step === "budget" && (
                                <div className="space-y-6">
                                    <div className="space-y-2 mb-6">
                                        <h2 className="text-2xl font-bold">Expectativas</h2>
                                        <p className="text-muted-foreground">Para ofrecerte la mejor solución.</p>
                                    </div>

                                    <div className="space-y-4">
                                        <Label>Tiempo de implementación deseado</Label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {["Inmediato", "1-3 Meses", "Planificación anual"].map(opt => (
                                                <SelectionCard
                                                    key={opt}
                                                    selected={data.timeline === opt}
                                                    onClick={() => updateData("timeline", opt)}
                                                    label={opt}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <Label>Rango de Inversión Mensual Estimado</Label>
                                        <div className="grid grid-cols-1 gap-3">
                                            {["< $1M COP (Básico)", "$1M - $3M COP (Pyme)", "+ $3M COP (Enterprise)"].map(opt => (
                                                <SelectionCard
                                                    key={opt}
                                                    selected={data.budgetRange === opt}
                                                    onClick={() => updateData("budgetRange", opt)}
                                                    label={opt}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm font-medium">
                                    {error}
                                </div>
                            )}

                            <div className="flex justify-between pt-6 border-t border-border/50">
                                {step !== "contact" && (
                                    <Button variant="ghost" onClick={handleBack} disabled={loading}>
                                        <ChevronLeft className="mr-2 h-4 w-4" />
                                        Atrás
                                    </Button>
                                )}
                                <div className={step === "contact" ? "ml-auto" : ""}>
                                    <Button
                                        onClick={handleNext}
                                        disabled={loading}
                                        className="min-w-[140px]"
                                        variant={step === "budget" ? "premium" : "default"}
                                    >
                                        {loading ? "Enviando..." : step === "budget" ? "Solicitar Análisis" : "Continuar"}
                                        {!loading && step !== "budget" && <ArrowRight className="ml-2 h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </CardContent>
            </Card>
        </div>
    )
}
