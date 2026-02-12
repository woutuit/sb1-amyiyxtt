export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  plan_type: 'basic' | 'premium' | 'enterprise';
  disk_quota_mb: number;
  disk_used_mb: number;
  bandwidth_quota_mb: number;
  bandwidth_used_mb: number;
  created_at: string;
  updated_at: string;
}

export interface Domain {
  id: string;
  user_id: string;
  domain_name: string;
  status: 'active' | 'pending' | 'suspended';
  document_root: string;
  php_version: string;
  ssl_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Database {
  id: string;
  user_id: string;
  domain_id: string | null;
  database_name: string;
  database_type: 'mysql' | 'postgresql';
  database_user: string;
  size_mb: number;
  created_at: string;
}

export interface DNSRecord {
  id: string;
  domain_id: string;
  record_type: 'A' | 'AAAA' | 'CNAME' | 'MX' | 'TXT' | 'NS' | 'SRV' | 'CAA';
  name: string;
  value: string;
  ttl: number;
  priority: number;
  status: 'active' | 'pending' | 'disabled';
  created_at: string;
  updated_at: string;
}

export interface DomainWithDNS extends Domain {
  dns_records: DNSRecord[];
}
