import React, { useState } from 'react';
import { I18N } from '../data/i18n';
import { BRAND_LOGO_URL } from '../data/products';
import { Language, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface AccountSignInViewProps {
  lang: Language;
  user: UserProfile | null;
  onSignIn: (profile: UserProfile) => void;
  onSignOut: () => void;
}

export const AccountSignInView: React.FC<AccountSignInViewProps> = ({
  lang,
  user,
  onSignIn,
  onSignOut,
}) => {
  const dict = I18N[lang];
  const [email, setEmail] = useState(user?.email || 'sales.kainumchok@gmail.com');
  const [name, setName] = useState(user?.name || 'นภาวรรณ ศรีสุวรรณ');
  const [branch, setBranch] = useState(user?.branch || 'คลังสินค้าตลาดไท (ปทุมธานี)');
  const [role, setRole] = useState(user?.role || 'ผู้จัดการฝ่ายขายส่ง');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSignIn({
      email: email.trim(),
      name: name.trim() || email.split('@')[0],
      branch: branch.trim(),
      role: role.trim(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto py-gutter-md flex flex-col gap-gutter-lg">
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <SafeImage
            src={BRAND_LOGO_URL}
            alt="Kai Num Chok"
            className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold shrink-0"
          />
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">{dict.authTitle}</h1>
            <p className="text-body-md text-light-on-surface-variant">{dict.authSubtitle}</p>
          </div>
        </div>

        {user && (
          <div className="bg-light-secondary-container border border-brand-gold rounded p-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="min-w-0">
              <p className="text-label-sm font-label text-light-on-secondary-container">
                {dict.authSignedInAs}
              </p>
              <p className="font-title text-title-md text-light-on-secondary-container truncate">
                {user.name} ({user.email})
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant text-label-sm font-label hover:bg-light-error-container shrink-0 cursor-pointer"
            >
              {dict.authSignOutBtn}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-label text-light-on-surface-variant">
              {dict.authEmailLabel}
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm text-body-md font-mono focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-label-sm font-label text-light-on-surface-variant">
              {dict.authNameLabel}
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.authBranchLabel}
              </span>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-label-sm font-label text-light-on-surface-variant">
                {dict.authRoleLabel}
              </span>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm text-body-md focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          {savedNotice && (
            <div
              role="status"
              className="p-gutter-sm rounded bg-success-container text-on-success-container text-label-sm font-label"
            >
              {lang === 'th'
                ? 'บันทึกข้อมูลบัญชีผู้ใช้งานเรียบร้อยแล้ว'
                : 'Operator profile saved!'}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              account_circle
            </span>
            <span>{dict.authSignInBtn}</span>
          </button>
        </form>
      </section>
    </div>
  );
};
