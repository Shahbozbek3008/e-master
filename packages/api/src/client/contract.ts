import type {
  AdminKind,
  AdminList,
  AdminListQuery,
  AdminRecord,
  AdminSession,
  AdminStats,
  ModerationAction,
  QueueItem,
  RejectInput,
} from '../admin';
import type {
  CatalogPage,
  JobDetail,
  JobInput,
  JobsQuery,
  JobSummary,
  MasterDetail,
  MasterProfileInput,
  MastersQuery,
  MasterSummary,
  Media,
  MediaKind,
  MyJob,
  MyMasterProfile,
  ReportInput,
  Review,
  ReviewInput,
  ReviewsPage,
  Role,
  SessionUser,
} from '../model';

export type OtpRequest = { phone: string };
export type OtpVerify = { phone: string; code: string; role?: Exclude<Role, 'ADMIN'>; googleTicket?: string };
export type OtpResult = { resendIn: number };
export type VerifyResult = { token: string | null; user: SessionUser | null; needsRole: boolean };
export type GoogleSignIn = { idToken: string };
export type GoogleResult = { token: string; user: SessionUser; ticket: null; email: null } | { token: null; user: null; ticket: string; email: string };

export type UploadRequest = { kind: MediaKind; contentType: string; size: number };
export type UploadTicket = { uploadUrl: string; media: Media };

export interface PublicApi {
  auth: {
    requestOtp(input: OtpRequest): Promise<OtpResult>;
    verifyOtp(input: OtpVerify): Promise<VerifyResult>;
    google(input: GoogleSignIn): Promise<GoogleResult>;
    me(): Promise<SessionUser | null>;
    logout(): Promise<void>;
  };
  masters: {
    list(query: MastersQuery): Promise<CatalogPage<MasterSummary>>;
    get(id: string): Promise<MasterDetail | null>;
    /** Newest first. */
    reviews(id: string, cursor?: string): Promise<ReviewsPage>;
    /** Creates the viewer’s review of this master, or replaces it: one review per client per master. */
    review(id: string, input: ReviewInput): Promise<Review>;
    /** Records that the viewer called or wrote to the master from the app; this is what unlocks reviewing. */
    contacted(id: string): Promise<void>;
  };
  jobs: {
    list(query: JobsQuery): Promise<CatalogPage<JobSummary>>;
    get(id: string): Promise<JobDetail | null>;
    mine(): Promise<MyJob[]>;
    create(input: JobInput): Promise<MyJob>;
    update(id: string, input: JobInput): Promise<MyJob>;
    close(id: string, reason: 'FOUND' | 'NOT_NEEDED'): Promise<MyJob>;
    extend(id: string): Promise<MyJob>;
    remove(id: string): Promise<void>;
  };
  profile: {
    get(): Promise<MyMasterProfile | null>;
    save(input: MasterProfileInput): Promise<MyMasterProfile>;
    setBusy(busy: boolean): Promise<MyMasterProfile>;
    rename(name: string): Promise<SessionUser>;
  };
  uploads: { presign(input: UploadRequest): Promise<UploadTicket> };
  reports: { create(input: ReportInput): Promise<void> };
}

export interface AdminApi {
  auth: {
    login(input: { email: string; password: string }): Promise<AdminSession>;
    me(): Promise<AdminSession | null>;
    logout(): Promise<void>;
  };
  stats(): Promise<AdminStats>;
  queue(): Promise<QueueItem[]>;
  list<K extends AdminKind>(kind: K, query: AdminListQuery<K>): Promise<AdminList<K>>;
  get<K extends AdminKind>(kind: K, id: string): Promise<AdminRecord[K] | null>;
  moderate(kind: AdminKind, id: string, action: ModerationAction): Promise<void>;
  reject(kind: 'masters' | 'jobs', id: string, input: RejectInput): Promise<void>;
  resolveReport(id: string, blockTarget: boolean): Promise<void>;
}

export type ApiMode = 'mock' | 'http';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details: Record<string, unknown> = {},
  ) {
    super(message);
  }
}
