
import React from 'react';
import { Theme } from '../types';

interface ProfileScreenProps {
    theme: Theme;
    onThemeChange: (theme: Theme) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ theme, onThemeChange }) => {
    const toggleTheme = () => {
        onThemeChange(theme === Theme.Light ? Theme.Dark : Theme.Light);
    };

    const handleNotImplemented = () => {
        alert('This feature is not yet implemented.');
    };

    return (
        <div className="p-4 pb-20">
            <h1 className="font-display text-2xl font-bold text-gray-800 dark:text-white mb-6">Profile & Settings</h1>

            <div className="space-y-4">
                {/* User Info Card */}
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-md flex items-center space-x-4">
                    <img src="https://picsum.photos/seed/user/80/80" alt="User" className="w-16 h-16 rounded-full" />
                    <div>
                        <h2 className="font-bold text-lg text-gray-800 dark:text-white">Alex Doe</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">alex.doe@student.upm.edu</p>
                    </div>
                </div>

                {/* Settings List */}
                <div className="bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-md">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        <li className="p-3 flex justify-between items-center">
                            <span className="text-gray-700 dark:text-gray-300">Dark Mode</span>
                            <button onClick={toggleTheme} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${theme === Theme.Dark ? 'bg-red-500' : 'bg-gray-300'}`}>
                                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${theme === Theme.Dark ? 'translate-x-6' : 'translate-x-1'}`} />
                            </button>
                        </li>
                         <li onClick={handleNotImplemented} className="p-3 flex justify-between items-center cursor-pointer">
                            <span className="text-gray-700 dark:text-gray-300">Language</span>
                            <span className="text-gray-500 dark:text-gray-400">English</span>
                        </li>
                         <li onClick={handleNotImplemented} className="p-3 flex justify-between items-center cursor-pointer">
                            <span className="text-gray-700 dark:text-gray-300">Notifications</span>
                            <span className="text-gray-500 dark:text-gray-400">On</span>
                        </li>
                         <li onClick={handleNotImplemented} className="p-3 flex justify-between items-center cursor-pointer">
                            <span className="text-gray-700 dark:text-gray-300">Accessibility</span>
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                        </li>
                    </ul>
                </div>

                 <div className="bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-md">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                         <li onClick={handleNotImplemented} className="p-3 flex justify-between items-center text-red-500 dark:text-red-400 cursor-pointer">
                            <span>Log Out</span>
                        </li>
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default ProfileScreen;
