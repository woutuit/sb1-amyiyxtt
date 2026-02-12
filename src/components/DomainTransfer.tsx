import { useState, useEffect } from 'react';
import { RefreshCw, Copy, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Domain } from '../types/database';

export function DomainTransfer() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<string>('');
  const [transferCode, setTransferCode] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadDomains();
  }, []);

  const loadDomains = async () => {
    try {
      const { data, error } = await supabase
        .from('domains')
        .select('*')
        .eq('status', 'active')
        .order('domain_name');

      if (error) throw error;
      setDomains(data || []);
      if (data && data.length > 0) {
        setSelectedDomain(data[0].id);
      }
    } catch (error) {
      console.error('Error loading domains:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateTransferCode = () => {
    setGenerating(true);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 16; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
      if ((i + 1) % 4 === 0 && i < 15) code += '-';
    }
    setTimeout(() => {
      setTransferCode(code);
      setGenerating(false);
    }, 1000);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(transferCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const selectedDomainData = domains.find((d) => d.id === selectedDomain);

  if (loading) {
    return <div className="text-center py-8">Loading domains...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Domain Transfer</h2>
        </div>
      </div>

      <div className="p-6">
        {domains.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <RefreshCw className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No domains found</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Domain
              </label>
              <select
                value={selectedDomain}
                onChange={(e) => {
                  setSelectedDomain(e.target.value);
                  setTransferCode('');
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {domains.map((domain) => (
                  <option key={domain.id} value={domain.id}>
                    {domain.domain_name}
                  </option>
                ))}
              </select>
            </div>

            {selectedDomainData && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium mb-1">Domain Information</p>
                    <ul className="space-y-1 text-blue-700">
                      <li>Domain: {selectedDomainData.domain_name}</li>
                      <li>Status: {selectedDomainData.status}</li>
                      <li>
                        SSL: {selectedDomainData.ssl_enabled ? 'Enabled' : 'Disabled'}
                      </li>
                      <li>
                        Created: {new Date(selectedDomainData.created_at).toLocaleDateString()}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div>
              <button
                onClick={generateTransferCode}
                disabled={generating}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-5 h-5 ${generating ? 'animate-spin' : ''}`} />
                {generating ? 'Generating...' : 'Generate Transfer Code'}
              </button>
            </div>

            {transferCode && (
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transfer Authorization Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={transferCode}
                      readOnly
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-white font-mono text-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg transition-colors"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">Important Information</p>
                      <ul className="list-disc list-inside space-y-1 text-amber-700">
                        <li>This code is required to transfer your domain to another registrar</li>
                        <li>Keep this code secure and do not share it publicly</li>
                        <li>The code expires after 30 days</li>
                        <li>Domain must be unlocked before transfer</li>
                        <li>Transfer may take 5-7 days to complete</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
