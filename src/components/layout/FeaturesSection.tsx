"use client"

import { motion } from "framer-motion"
import { ShieldCheck, TrendingUp, Users, Smartphone, Zap, Database } from "lucide-react"

const features = [
    {
        colSpan: 2,
        icon: <Users className="h-8 w-8 text-blue-400" />,
        title: "Agentes IA de Venta 24/7",
        desc: "Tus clientes compran por WhatsApp sin intervención humana. El agente entiende lenguaje natural, resuelve dudas, cotiza y cierra la venta.",
        gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
        colSpan: 1,
        icon: <TrendingUp className="h-8 w-8 text-purple-400" />,
        title: "Control Operativo",
        desc: "Despachos automatizados y seguimiento en tiempo real.",
        gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
        colSpan: 1,
        icon: <ShieldCheck className="h-8 w-8 text-emerald-400" />,
        title: "Auditoría Total",
        desc: "Conciliación automática de recaudos. 0 fugas de dinero.",
        gradient: "from-emerald-500/20 to-green-500/20"
    },
    {
        colSpan: 2,
        icon: <Smartphone className="h-8 w-8 text-orange-400" />,
        title: "App Conductores & Pasajeros",
        desc: "Ecosistema móvil integrado. Los conductores gestionan sus rutas y los pasajeros sus reservas en tiempo real desde una interfaz moderna.",
        gradient: "from-orange-500/20 to-amber-500/20"
    }
]

export function FeaturesSection() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Más que software, <br />
                        <span className="text-gradient">Inteligencia Operativa</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Una suite completa de herramientas diseñadas específicamente para escalar cooperativas de transporte modernas.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`group relative glass-card rounded-3xl p-8 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${feature.colSpan === 2 ? 'md:col-span-2' : ''}`}
                        >
                            {/* Hover Gradient Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className="mb-6 inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                                    <p className="text-muted-foreground text-base leading-relaxed group-hover:text-gray-300 transition-colors">
                                        {feature.desc}
                                    </p>
                                </div>

                                {feature.colSpan === 2 && (
                                    <div className="mt-8 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                                        Conocer más <TrendingUp className="ml-2 h-4 w-4" />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
