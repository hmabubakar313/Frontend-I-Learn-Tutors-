import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import {
    Globe,
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import { Button } from '../ui/button';
import { SignedIn, SignedOut, SignInButton, useAuth, UserButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
    const navigate = useNavigate();
    const { t, currentLanguage, changeLanguage, availableLanguages } = useLanguage();
    const { isSignedIn, user } = useUser();

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center space-x-3 flex-shrink-0">
                        <img
                            src="/ilearn-tutors-logo.png"
                            alt="I Learn Tutors - Professional Educational Platform"
                            className="h-12 w-auto object-contain flex-shrink-0"
                            onError={(e) => {
                                e.target.src = '/ilearn-tutors-logo.svg';
                                e.target.onerror = null;
                            }}
                        />
                        <span className="hidden sm:flex text-sm sm:text-base lg:text-lg font-semibold bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
                            Envision Transforming Entrepreneurs
                        </span>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                        {/* User Type Sign Up Buttons */}
                        {/* <div className="hidden xl:flex items-center space-x-2 mr-4">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate('/signup/student')}
                                className="border-blue-500 text-blue-600 hover:bg-blue-50 text-xs px-3 py-1"
                            >
                                👨‍🎓 Student Sign Up
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate('/signup/parent')}
                                className="border-green-500 text-green-600 hover:bg-green-50 text-xs px-3 py-1"
                            >
                                👨‍👩‍👧‍👦 Parent Sign Up
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate('/signup/tutor')}
                                className="border-purple-500 text-purple-600 hover:bg-purple-50 text-xs px-3 py-1"
                            >
                                👨‍🏫 Tutor Sign Up
                            </Button>
                        </div> */}

                        {/* Mobile Navigation Menu */}
                        <div className="">
                            <details className="group">
                                <summary className="flex items-center cursor-pointer border border-gray-300 rounded-lg px-3 py-2 hover:bg-gray-50">
                                    <span className="text-sm font-medium">Menu</span>
                                    <svg className="w-4 h-4 ml-2 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </summary>

                                <div className="absolute top-full mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                    <div className="p-2 space-y-2">
                                        {/* Sign Up Options */}
                                        <div className="border-b border-gray-200 pb-2 mb-2">
                                            <p className="text-xs font-semibold text-gray-500 px-3 py-1">Sign Up As:</p>
                                            <button
                                                onClick={() => navigate('/signup/student')}
                                                className="w-full text-left px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                            >
                                                👨‍🎓 Student
                                            </button>
                                            <button
                                                onClick={() => navigate('/signup/parent')}
                                                className="w-full text-left px-3 py-2 text-sm font-medium text-green-600 hover:bg-green-50 rounded-md transition-colors"
                                            >
                                                👨‍👩‍👧‍👦 Parent
                                            </button>
                                            <button
                                                onClick={() => navigate('/signup/tutor')}
                                                className="w-full text-left px-3 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-md transition-colors"
                                            >
                                                👨‍🏫 Tutor
                                            </button>
                                        </div>

                                        {/* Main Navigation */}
                                        <button
                                            onClick={() => navigate('/subscription')}
                                            className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors"
                                        >
                                            📈 My Plans
                                        </button>
                                        <button
                                            onClick={() => navigate('/donate')}
                                            className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
                                        >
                                            ❤️ Donate Now
                                        </button>
                                        <button
                                            onClick={() => navigate('/assignment-help')}
                                            className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-md transition-colors"
                                        >
                                            📝 Assignments
                                        </button>
                                        <button
                                            onClick={() => navigate('/printable-worksheets')}
                                            className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-md transition-colors"
                                        >
                                            📄 Worksheets
                                        </button>
                                        <div className="relative">
                                            <details className="group">
                                                <summary className="flex items-center cursor-pointer border border-gray-300 rounded-lg px-3 py-2 hover:bg-gray-50">
                                                    <Globe className="w-4 h-4 mr-2" />
                                                    <span className="text-sm font-medium">
                                                        {availableLanguages.find(lang => lang.code === currentLanguage)?.flag} {availableLanguages.find(lang => lang.code === currentLanguage)?.name}
                                                    </span>
                                                    <svg className="w-4 h-4 ml-2 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </summary>

                                                <div className="absolute top-full -right-[30%] md:-right-[30%] lg:-right-[158%] xl:-right-[158%] lg:-top-[250%] mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                                                    <Tabs defaultValue="european" className="p-3">
                                                        <TabsList className="grid grid-cols-3 w-full bg-gray-100 rounded-md mb-3 h-10">
                                                            <TabsTrigger value="european" className="text-xs h-8 px-2 rounded-sm">🇪🇺 European</TabsTrigger>
                                                            <TabsTrigger value="asian" className="text-xs h-8 px-2 rounded-sm">🌏 Asian</TabsTrigger>
                                                            <TabsTrigger value="other" className="text-xs h-8 px-2 rounded-sm">🌍 Other</TabsTrigger>
                                                        </TabsList>

                                                        <TabsContent value="european" className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                                                            <div className="grid grid-cols-2 gap-2">
                                                                {[
                                                                    { code: 'en', name: 'English', flag: '🇬🇧' },
                                                                    { code: 'fr', name: 'Français', flag: '🇫🇷' },
                                                                    { code: 'es', name: 'Español', flag: '🇪🇸' },
                                                                    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
                                                                    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
                                                                    { code: 'pt', name: 'Português', flag: '🇵🇹' },
                                                                    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
                                                                    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' }
                                                                ].map((lang) => (
                                                                    <button
                                                                        key={lang.code}
                                                                        onClick={() => {
                                                                            changeLanguage(lang.code);
                                                                            document.activeElement.blur();
                                                                        }}
                                                                        className={`flex items-center px-3 py-2 text-sm rounded-lg hover:bg-blue-50 transition-colours ${currentLanguage === lang.code ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
                                                                            }`}
                                                                    >
                                                                        <span className="mr-2">{lang.flag}</span>
                                                                        {lang.name}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </TabsContent>

                                                        <TabsContent value="asian" className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                                                            <div className="grid grid-cols-2 gap-2">
                                                                {[
                                                                    { code: 'zh', name: '中文', flag: '🇨🇳' },
                                                                    { code: 'ja', name: '日本語', flag: '🇯🇵' },
                                                                    { code: 'ko', name: '한국어', flag: '🇰🇷' },
                                                                    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
                                                                    { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
                                                                    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
                                                                ].map((lang) => (
                                                                    <button
                                                                        key={lang.code}
                                                                        onClick={() => {
                                                                            changeLanguage(lang.code);
                                                                            document.activeElement.blur();
                                                                        }}
                                                                        className={`flex items-center px-3 py-2 text-sm rounded-lg hover:bg-blue-50 transition-colours ${currentLanguage === lang.code ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
                                                                            }`}
                                                                    >
                                                                        <span className="mr-2">{lang.flag}</span>
                                                                        {lang.name}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </TabsContent>

                                                        <TabsContent value="other" className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                                                            <div className="grid grid-cols-2 gap-2">
                                                                {[
                                                                    { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' },
                                                                    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
                                                                    { code: 'he', name: 'עברית', flag: '🇮🇱' },
                                                                    { code: 'th', name: 'ไทย', flag: '🇹🇭' }
                                                                ].map((lang) => (
                                                                    <button
                                                                        key={lang.code}
                                                                        onClick={() => {
                                                                            changeLanguage(lang.code);
                                                                            document.activeElement.blur();
                                                                        }}
                                                                        className={`flex items-center px-3 py-2 text-sm rounded-lg hover:bg-blue-50 transition-colours ${currentLanguage === lang.code ? 'bg-blue-100 text-blue-700' : 'text-gray-700'
                                                                            }`}
                                                                    >
                                                                        <span className="mr-2">{lang.flag}</span>
                                                                        {lang.name}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </TabsContent>

                                                    </Tabs>
                                                </div>
                                            </details>
                                        </div>
                                    </div>
                                </div>
                            </details>
                        </div>

                        {/* Quick Action Buttons - Always Visible */}
                        <div className="hidden lg:flex flex items-center space-x-2">
                            <button
                                onClick={async () => {
                                    try {
                                        const response = await fetch(`${BACKEND_URL}/payments/direct-donation?amount=2500`, {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' }
                                        });
                                        const result = await response.json();
                                        if (result.success) {
                                            window.location.href = result.checkout_url;
                                        }
                                    } catch (e) {
                                        console.error('Payment error:', e);
                                    }
                                }}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg font-semibold transition-colors text-xs md:text-sm animate-pulse"
                            >
                                💝 £25
                            </button>
                            <button
                                onClick={async () => {
                                    try {
                                        const response = await fetch(`${BACKEND_URL}/payments/direct-subscription?plan=premium`, {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' }
                                        });
                                        const result = await response.json();
                                        if (result.success) {
                                            window.location.href = result.checkout_url;
                                        }
                                    } catch (e) {
                                        console.error('Payment error:', e);
                                    }
                                }}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg font-semibold transition-colors text-xs md:text-sm"
                            >
                                ⭐ Pro
                            </button>
                        </div>

                        <SignedOut>
                            <SignInButton />
                        </SignedOut>
                        <SignedIn>
                            <UserButton />
                            {isSignedIn && (
                                <a href={"/UserProfile"}>
                                    <span>{user.fullName}</span>
                                </a>
                            )}
                        </SignedIn>
                        <Button onClick={() => navigate('/auth/student')} className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 font-bold">
                            🚀 Free Trial <span className='hidden md:flex'>- No Payment</span>
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar