import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, User, Volume2, Moon } from 'lucide-react';
import { motion } from 'motion/react';

export function Settings() {
  return (
    <div className="space-y-12 max-w-4xl">
      <header className="space-y-2">
        <h1 className="text-4xl font-black text-navy flex items-center gap-4">
          <SettingsIcon className="text-indian-green" size={40} />
          Settings
        </h1>
        <p className="text-slate-500">Manage your preferences and account settings.</p>
      </header>

      <div className="space-y-6">
        {/* Profile Section */}
        <section className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-saffron via-white to-indian-green flex items-center justify-center text-2xl font-bold text-navy shadow-lg shadow-saffron/20 border border-slate-100">
              AM
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-navy">Arijit Mahata</h3>
              <p className="text-slate-500">subhaschandram43@gmail.com</p>
            </div>
            <button className="ml-auto px-6 py-2 bg-saffron/10 hover:bg-saffron/20 text-saffron rounded-xl transition-all font-semibold">
              Edit Profile
            </button>
          </div>
          
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <SettingItem icon={Bell} label="Notifications" description="Manage how you receive alerts" />
            <SettingItem icon={Shield} label="Privacy & Security" description="Control your data and account" />
            <SettingItem icon={Volume2} label="Sound Effects" description="Enable or disable UI sounds" active />
            <SettingItem icon={Moon} label="Appearance" description="Customize your theme preferences" />
          </div>
        </section>

        {/* Danger Zone */}
        <section className="p-8 bg-red-50 border border-red-100 rounded-3xl space-y-4">
          <h3 className="text-xl font-bold text-red-600">Danger Zone</h3>
          <p className="text-slate-600 text-sm">Once you delete your account, there is no going back. Please be certain.</p>
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all">
            Delete Account
          </button>
        </section>
      </div>
    </div>
  );
}

function SettingItem({ icon: Icon, label, description, active = false }: any) {
  return (
    <button className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all text-left group">
      <div className="p-3 bg-slate-100 rounded-xl group-hover:bg-saffron/10 transition-colors">
        <Icon size={20} className="text-indian-green group-hover:text-saffron" />
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-navy">{label}</h4>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      {active && (
        <div className="w-10 h-6 bg-saffron rounded-full relative">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
        </div>
      )}
    </button>
  );
}
