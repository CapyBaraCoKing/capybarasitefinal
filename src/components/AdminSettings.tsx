import { useState } from 'react';

type SettingsTab = 'server' | 'verification' | 'moderation' | 'automod' | 'auditlog' | 'bot';

interface SettingsData {
  server: {
    name: string;
    icon: string;
    description: string;
    region: string;
  };
  verification: {
    enabled: boolean;
    role: string;
    threshold: number;
    exemptRoles: string[];
  };
  moderation: {
    enableStrikes: boolean;
    strikePoints: number;
    autoBanThreshold: number;
    timeoutDuration: number;
  };
  automod: {
    enabled: boolean;
    spamFilter: boolean;
    linkFilter: boolean;
    capsFilter: boolean;
    emojiSpamFilter: boolean;
    wordFilter: boolean;
    filteredWords: string[];
  };
  auditlog: {
    enabled: boolean;
    retentionDays: number;
    logChannels: boolean;
    logMembers: boolean;
    logMessages: boolean;
  };
  bot: {
    status: string;
    prefix: string;
    embedColor: string;
    autoRespond: boolean;
    responseChannel: string;
  };
}

const defaultSettings: SettingsData = {
  server: {
    name: 'My Server',
    icon: '',
    description: 'Welcome to our community!',
    region: 'us-west',
  },
  verification: {
    enabled: false,
    role: '',
    threshold: 10,
    exemptRoles: [],
  },
  moderation: {
    enableStrikes: true,
    strikePoints: 3,
    autoBanThreshold: 10,
    timeoutDuration: 3600,
  },
  automod: {
    enabled: true,
    spamFilter: true,
    linkFilter: false,
    capsFilter: true,
    emojiSpamFilter: true,
    wordFilter: false,
    filteredWords: [],
  },
  auditlog: {
    enabled: true,
    retentionDays: 90,
    logChannels: true,
    logMembers: true,
    logMessages: true,
  },
  bot: {
    status: 'online',
    prefix: '!',
    embedColor: '#5865F2',
    autoRespond: true,
    responseChannel: '',
  },
};

const regions = [
  { value: 'us-west', label: 'US West' },
  { value: 'us-east', label: 'US East' },
  { value: 'eu-west', label: 'EU West' },
  { value: 'eu-central', label: 'EU Central' },
  { value: 'asia-pacific', label: 'Asia Pacific' },
];

const statusOptions = [
  { value: 'online', label: 'Online' },
  { value: 'idle', label: 'Idle' },
  { value: 'dnd', label: 'Do Not Disturb' },
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('server');
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  const [newFilteredWord, setNewFilteredWord] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSetting = <K extends keyof SettingsData>(
    section: K,
    data: Partial<SettingsData[K]>
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  };

  const addFilteredWord = () => {
    if (newFilteredWord.trim()) {
      updateSetting('automod', {
        filteredWords: [...settings.automod.filteredWords, newFilteredWord.trim()],
      });
      setNewFilteredWord('');
    }
  };

  const removeFilteredWord = (word: string) => {
    updateSetting('automod', {
      filteredWords: settings.automod.filteredWords.filter((w) => w !== word),
    });
  };

  const tabs: { id: SettingsTab; label: string }[] = [
    { id: 'server', label: 'Server' },
    { id: 'verification', label: 'Verification' },
    { id: 'moderation', label: 'Moderation' },
    { id: 'automod', label: 'Auto-Mod' },
    { id: 'auditlog', label: 'Audit Log' },
    { id: 'bot', label: 'Bot Config' },
  ];

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h1>Server Settings</h1>
        <p>Manage your server configuration</p>
      </div>

      <div className="settings-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="settings-content">
        {activeTab === 'server' && (
          <div className="settings-section">
            <h2>Server Settings</h2>
            
            <div className="form-group">
              <label>Server Name</label>
              <input
                type="text"
                value={settings.server.name}
                onChange={(e) => updateSetting('server', { name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Server Icon</label>
              <div className="icon-upload">
                <div className="icon-preview">
                  {settings.server.icon ? (
                    <img src={settings.server.icon} alt="Server icon" />
                  ) : (
                    <div className="icon-placeholder">
                      <span>+</span>
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Enter icon URL"
                  value={settings.server.icon}
                  onChange={(e) => updateSetting('server', { icon: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={settings.server.description}
                onChange={(e) => updateSetting('server', { description: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Region</label>
              <select
                value={settings.server.region}
                onChange={(e) => updateSetting('server', { region: e.target.value })}
              >
                {regions.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="settings-section">
            <h2>Verification Settings</h2>
            
            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Enable Verification</label>
                <span>Require new members to verify before accessing channels</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.verification.enabled}
                  onChange={(e) => updateSetting('verification', { enabled: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group">
              <label>Verification Role</label>
              <select
                value={settings.verification.role}
                onChange={(e) => updateSetting('verification', { role: e.target.value })}
                disabled={!settings.verification.enabled}
              >
                <option value="">Select a role</option>
                <option value="verified">Verified</option>
                <option value="member">Member</option>
              </select>
            </div>

            <div className="form-group">
              <label>Message Threshold: {settings.verification.threshold}</label>
              <input
                type="range"
                min="1"
                max="50"
                value={settings.verification.threshold}
                onChange={(e) => updateSetting('verification', { threshold: parseInt(e.target.value) })}
                disabled={!settings.verification.enabled}
              />
              <span className="form-hint">Messages required to gain access</span>
            </div>

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'moderation' && (
          <div className="settings-section">
            <h2>Moderation Settings</h2>
            
            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Enable Strike System</label>
                <span>Track rule violations with strikes</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.moderation.enableStrikes}
                  onChange={(e) => updateSetting('moderation', { enableStrikes: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group">
              <label>Points per Strike</label>
              <input
                type="number"
                min="1"
                max="10"
                value={settings.moderation.strikePoints}
                onChange={(e) => updateSetting('moderation', { strikePoints: parseInt(e.target.value) })}
              />
              <span className="form-hint">Number of points added per strike</span>
            </div>

            <div className="form-group">
              <label>Auto-Ban Threshold</label>
              <input
                type="number"
                min="1"
                max="100"
                value={settings.moderation.autoBanThreshold}
                onChange={(e) => updateSetting('moderation', { autoBanThreshold: parseInt(e.target.value) })}
              />
              <span className="form-hint">Points at which users are automatically banned</span>
            </div>

            <div className="form-group">
              <label>Default Timeout (minutes)</label>
              <input
                type="number"
                min="1"
                max="1440"
                value={Math.round(settings.moderation.timeoutDuration / 60)}
                onChange={(e) => updateSetting('moderation', { timeoutDuration: parseInt(e.target.value) * 60 })}
              />
            </div>

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'automod' && (
          <div className="settings-section">
            <h2>Auto-Mod Rules</h2>
            
            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Enable Auto-Mod</label>
                <span>Automatically moderate content</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.enabled}
                  onChange={(e) => updateSetting('automod', { enabled: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Spam Filter</label>
                <span>Block mass spam messages</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.spamFilter}
                  onChange={(e) => updateSetting('automod', { spamFilter: e.target.checked })}
                  disabled={!settings.automod.enabled}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Link Filter</label>
                <span>Block suspicious links</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.linkFilter}
                  onChange={(e) => updateSetting('automod', { linkFilter: e.target.checked })}
                  disabled={!settings.automod.enabled}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Capitalization Filter</label>
                <span>Block excessive caps (70%+)</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.capsFilter}
                  onChange={(e) => updateSetting('automod', { capsFilter: e.target.checked })}
                  disabled={!settings.automod.enabled}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Emoji Spam Filter</label>
                <span>Block excessive emoji use</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.emojiSpamFilter}
                  onChange={(e) => updateSetting('automod', { emojiSpamFilter: e.target.checked })}
                  disabled={!settings.automod.enabled}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Word Filter</label>
                <span>Filter blocked words</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.automod.wordFilter}
                  onChange={(e) => updateSetting('automod', { wordFilter: e.target.checked })}
                  disabled={!settings.automod.enabled}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            {settings.automod.wordFilter && (
              <div className="form-group">
                <label>Filtered Words</label>
                <div className="word-list">
                  {settings.automod.filteredWords.map((word) => (
                    <span key={word} className="word-tag">
                      {word}
                      <button onClick={() => removeFilteredWord(word)}>×</button>
                    </span>
                  ))}
                </div>
                <div className="add-word">
                  <input
                    type="text"
                    placeholder="Add filtered word"
                    value={newFilteredWord}
                    onChange={(e) => setNewFilteredWord(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addFilteredWord()}
                  />
                  <button onClick={addFilteredWord}>Add</button>
                </div>
              </div>
            )}

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'auditlog' && (
          <div className="settings-section">
            <h2>Audit Log Settings</h2>
            
            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Enable Audit Log</label>
                <span>Track server events</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.auditlog.enabled}
                  onChange={(e) => updateSetting('auditlog', { enabled: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group">
              <label>Retention Period (days)</label>
              <input
                type="number"
                min="7"
                max="365"
                value={settings.auditlog.retentionDays}
                onChange={(e) => updateSetting('auditlog', { retentionDays: parseInt(e.target.value) })}
                disabled={!settings.auditlog.enabled}
              />
            </div>

            <div className="form-group">
              <label>Log Categories</label>
              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={settings.auditlog.logChannels}
                    onChange={(e) => updateSetting('auditlog', { logChannels: e.target.checked })}
                    disabled={!settings.auditlog.enabled}
                  />
                  Channel Events
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={settings.auditlog.logMembers}
                    onChange={(e) => updateSetting('auditlog', { logMembers: e.target.checked })}
                    disabled={!settings.auditlog.enabled}
                  />
                  Member Events
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={settings.auditlog.logMessages}
                    onChange={(e) => updateSetting('auditlog', { logMessages: e.target.checked })}
                    disabled={!settings.auditlog.enabled}
                  />
                  Message Events
                </label>
              </div>
            </div>

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'bot' && (
          <div className="settings-section">
            <h2>Bot Configuration</h2>
            
            <div className="form-group">
              <label>Bot Status</label>
              <select
                value={settings.bot.status}
                onChange={(e) => updateSetting('bot', { status: e.target.value })}
              >
                {statusOptions.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Command Prefix</label>
              <input
                type="text"
                maxLength={5}
                value={settings.bot.prefix}
                onChange={(e) => updateSetting('bot', { prefix: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Embed Color</label>
              <div className="color-input">
                <input
                  type="color"
                  value={settings.bot.embedColor}
                  onChange={(e) => updateSetting('bot', { embedColor: e.target.value })}
                />
                <input
                  type="text"
                  value={settings.bot.embedColor}
                  onChange={(e) => updateSetting('bot', { embedColor: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group toggle-group">
              <div className="toggle-label">
                <label>Auto-Respond</label>
                <span>Respond to member joins with welcome message</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.bot.autoRespond}
                  onChange={(e) => updateSetting('bot', { autoRespond: e.target.checked })}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="form-group">
              <label>Welcome Channel</label>
              <select
                value={settings.bot.responseChannel}
                onChange={(e) => updateSetting('bot', { responseChannel: e.target.value })}
                disabled={!settings.bot.autoRespond}
              >
                <option value="">Select a channel</option>
                <option value="welcome">#welcome</option>
                <option value="general">#general</option>
              </select>
            </div>

            <button className="save-button" onClick={handleSave}>
              {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      <style>{`
        .settings-panel {
          max-width: 800px;
          margin: 0 auto;
          padding: 32px;
          color: #e4e4e7;
        }

        .settings-header {
          margin-bottom: 32px;
        }

        .settings-header h1 {
          font-size: 28px;
          font-weight: 600;
          margin: 0 0 8px;
          color: #fff;
        }

        .settings-header p {
          color: #a1a1aa;
          margin: 0;
        }

        .settings-tabs {
          display: flex;
          gap: 4px;
          border-bottom: 1px solid #3f3f46;
          margin-bottom: 24px;
          overflow-x: auto;
        }

        .tab-button {
          background: transparent;
          border: none;
          color: #a1a1aa;
          padding: 12px 16px;
          font-size: 14px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .tab-button:hover {
          color: #e4e4e7;
        }

        .tab-button.active {
          color: #fff;
          border-bottom-color: #6366f1;
        }

        .settings-section {
          background: #27272a;
          border-radius: 12px;
          padding: 24px;
        }

        .settings-section h2 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 24px;
          color: #fff;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #e4e4e7;
          margin-bottom: 8px;
        }

        .form-group input[type="text"],
        .form-group input[type="number"],
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 10px 14px;
          background: #18181b;
          border: 1px solid #3f3f46;
          border-radius: 8px;
          color: #e4e4e7;
          font-size: 14px;
          box-sizing: border-box;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: #6366f1;
        }

        .form-group input:disabled,
        .form-group textarea:disabled,
        .form-group select:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .form-group textarea {
          min-height: 100px;
          resize: vertical;
        }

        .form-hint {
          display: block;
          font-size: 12px;
          color: #71717a;
          margin-top: 4px;
        }

        .form-group input[type="range"] {
          width: 100%;
          margin-top: 8px;
        }

        .toggle-group {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: #18181b;
          border-radius: 8px;
        }

        .toggle-label {
          flex: 1;
        }

        .toggle-label label {
          margin-bottom: 4px;
        }

        .toggle-label span {
          font-size: 12px;
          color: #71717a;
        }

        .toggle {
          position: relative;
          width: 48px;
          height: 28px;
          cursor: pointer;
        }

        .toggle input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          inset: 0;
          background: #3f3f46;
          border-radius: 14px;
          transition: 0.2s;
        }

        .toggle-slider:before {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          left: 4px;
          bottom: 4px;
          background: #fff;
          border-radius: 50%;
          transition: 0.2s;
        }

        .toggle input:checked + .toggle-slider {
          background: #6366f1;
        }

        .toggle input:checked + .toggle-slider:before {
          transform: translateX(20px);
        }

        .toggle input:disabled + .toggle-slider {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .icon-upload {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .icon-preview {
          width: 80px;
          height: 80px;
          border-radius: 12px;
          overflow: hidden;
          border: 2px dashed #3f3f46;
        }

        .icon-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .icon-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #18181b;
          color: #71717a;
          font-size: 24px;
        }

        .word-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
          min-height: 40px;
        }

        .word-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          background: #3f3f46;
          border-radius: 16px;
          font-size: 13px;
        }

        .word-tag button {
          background: transparent;
          border: none;
          color: #a1a1aa;
          padding: 0;
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
        }

        .word-tag button:hover {
          color: #fff;
        }

        .add-word {
          display: flex;
          gap: 8px;
        }

        .add-word input {
          flex: 1;
        }

        .add-word button {
          padding: 10px 16px;
          background: #3f3f46;
          border: none;
          border-radius: 8px;
          color: #e4e4e7;
          cursor: pointer;
        }

        .add-word button:hover {
          background: #52525b;
        }

        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
        }

        .checkbox-label input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: #6366f1;
        }

        .color-input {
          display: flex;
          gap: 12px;
        }

        .color-input input[type="color"] {
          width: 48px;
          height: 42px;
          padding: 2px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .color-input input[type="text"] {
          width: 120px;
        }

        .save-button {
          width: 100%;
          padding: 12px 24px;
          background: #6366f1;
          border: none;
          border-radius: 8px;
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 24px;
        }

        .save-button:hover {
          background: #4f46e5;
        }
      `}</style>
    </div>
  );
}