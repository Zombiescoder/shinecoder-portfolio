'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '@/components/providers/ThemeProvider'

interface ThemeConfig {
    name: string
    colors: {
        primary: string
        secondary: string
        accent: string
        background: string
        text: string
    }
}

export function ThemeUploader() {
    const [isOpen, setIsOpen] = useState(false)
    const [uploadedThemes, setUploadedThemes] = useState<ThemeConfig[]>([])
    const { setTheme } = useTheme()

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = (e) => {
            try {
                const content = e.target?.result as string
                const themeConfig: ThemeConfig = JSON.parse(content)

                // Validate theme config
                if (themeConfig.name && themeConfig.colors) {
                    setUploadedThemes([...uploadedThemes, themeConfig])
                    alert(`Theme "${themeConfig.name}" uploaded successfully!`)
                } else {
                    alert('Invalid theme file format')
                }
            } catch (error) {
                alert('Error parsing theme file. Please check the format.')
            }
        }
        reader.readAsText(file)
    }

    const applyTheme = (theme: ThemeConfig) => {
        // Apply theme colors to CSS variables
        document.documentElement.style.setProperty('--color-primary', theme.colors.primary)
        document.documentElement.style.setProperty('--color-secondary', theme.colors.secondary)
        document.documentElement.style.setProperty('--color-accent', theme.colors.accent)
        document.documentElement.style.setProperty('--color-background', theme.colors.background)
        document.documentElement.style.setProperty('--color-text', theme.colors.text)

        alert(`Theme "${theme.name}" applied!`)
    }

    return (
        <>
            {/* Theme Upload Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 px-6 py-3 bg-gradient-main text-white rounded-full shadow-lg hover:shadow-xl transition-shadow font-semibold"
            >
                🎨 Theme Manager
            </motion.button>

            {/* Theme Uploader Modal */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setIsOpen(false)}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full shadow-2xl"
                    >
                        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                            Theme Manager
                        </h2>

                        {/* Upload Section */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                                Upload Theme JSON File
                            </label>
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleFileUpload}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary dark:bg-gray-700 dark:text-white"
                            />
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                Upload a JSON file with theme configuration
                            </p>
                        </div>

                        {/* Uploaded Themes List */}
                        {uploadedThemes.length > 0 && (
                            <div className="space-y-2">
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    Uploaded Themes:
                                </h3>
                                {uploadedThemes.map((theme, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                                    >
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">
                                                {theme.name}
                                            </p>
                                            <div className="flex space-x-2 mt-1">
                                                <div
                                                    className="w-4 h-4 rounded-full"
                                                    style={{ backgroundColor: theme.colors.primary }}
                                                />
                                                <div
                                                    className="w-4 h-4 rounded-full"
                                                    style={{ backgroundColor: theme.colors.secondary }}
                                                />
                                                <div
                                                    className="w-4 h-4 rounded-full"
                                                    style={{ backgroundColor: theme.colors.accent }}
                                                />
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => applyTheme(theme)}
                                            className="px-4 py-1 bg-gradient-blue text-white rounded-full text-sm font-semibold hover:shadow-lg transition-shadow"
                                        >
                                            Apply
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {/* Example Theme Format */}
                        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <p className="text-sm font-medium mb-2 text-gray-900 dark:text-white">
                                Example Theme Format:
                            </p>
                            <pre className="text-xs text-gray-600 dark:text-gray-400 overflow-x-auto">
                                {JSON.stringify(
                                    {
                                        name: 'My Theme',
                                        colors: {
                                            primary: '#235EAD',
                                            secondary: '#8B5CF6',
                                            accent: '#EC4899',
                                            background: '#FFFFFF',
                                            text: '#202745',
                                        },
                                    },
                                    null,
                                    2
                                )}
                            </pre>
                        </div>

                        <button
                            onClick={() => setIsOpen(false)}
                            className="mt-4 w-full px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                        >
                            Close
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </>
    )
}

