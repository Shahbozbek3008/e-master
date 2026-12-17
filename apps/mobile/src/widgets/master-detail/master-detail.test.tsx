import type { MasterDetail } from '@e-master/api';
import { fireEvent, screen, waitFor, within } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useSession } from '@/entities/session';
import { MasterCard } from '@/entities/master';
import { api, queryClient, setApiToken } from '@/shared/api';
import { messages, renderWithApp } from '@/test/render';
import { MasterDetailView } from './master-detail';

// Runs against the real mock API: ratings are computed from seeded reviews, and review access
// (guest / client / master / contacted) is decided there exactly as the app sees it.

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn(), navigate: jest.fn(), back: jest.fn() },
  useNavigation: () => ({ getParent: () => undefined }),
  Stack: { Screen: () => null },
}));

const CODE = '123456';
const PHONE = { master: '901234567', ownerWithContact: '935551234', ownerNoContact: '907778899' };
const REVIEWED = 'u-master-1'; // 8 seeded reviews
const UNREVIEWED = 'u-master-3'; // none seeded
const { available, busy } = messages.masters;
const r = messages.app.reviews;

async function signInAs(phone: string) {
  setApiToken(null);
  const result = await api().auth.verifyOtp({ phone, code: CODE });
  if (!result.token || !result.user) throw new Error(`fixture user ${phone} did not sign in`);
  await useSession.getState().signIn(result.token, result.user);
  return result.user;
}

async function signOut() {
  setApiToken(null);
  useSession.setState({ status: 'guest', user: null });
}

async function loadMaster(id: string, patch: Partial<MasterDetail> = {}) {
  const master = await api().masters.get(id);
  if (!master) throw new Error(`fixture ${id} missing`);
  return { ...master, ...patch };
}

const ratingLabel = new RegExp(`^${messages.masters.ratingLabel.split('{rating}')[0]}`);
const allReviews = new RegExp(`^${r.all.slice(0, r.all.indexOf('(')).trim()}`);

beforeEach(signOut);
afterAll(() => queryClient.clear());

describe('MasterDetailView — parity with the catalog card', () => {
  it('shows the rating computed from reviews', async () => {
    const master = await loadMaster(REVIEWED);
    expect(master.rating?.count).toBe(8);
    await renderWithApp(<MasterDetailView master={master} />);
    expect(screen.getByLabelText(ratingLabel)).toBeOnTheScreen();
    expect(screen.getByText('(8 ta sharh)')).toBeOnTheScreen();
  });

  it('says so when a master has no reviews yet', async () => {
    const master = await loadMaster(UNREVIEWED);
    await renderWithApp(<MasterDetailView master={master} />);
    expect(screen.getByText(messages.masters.noReviews)).toBeOnTheScreen();
    expect(await screen.findByText(r.empty)).toBeOnTheScreen();
  });

  it.each([
    [false, available],
    [true, busy],
  ])('uses the same availability label as the card (busy: %s)', async (isBusy, label) => {
    const master = await loadMaster(REVIEWED, { busy: isBusy });
    await renderWithApp(
      <>
        <MasterCard master={master} onPress={jest.fn()} />
        <MasterDetailView master={master} />
      </>,
    );
    expect(screen.getAllByText(label)).toHaveLength(2);
  });

  it('shows every field the card shows: name, category, experience, areas and prices', async () => {
    const master = await loadMaster(REVIEWED);
    await renderWithApp(<MasterDetailView master={master} />);
    expect(screen.getAllByText(master.name).length).toBeGreaterThan(0);
    expect(screen.getByText(new RegExp(`^${messages.categories[master.category]} · `))).toBeOnTheScreen();
    for (const service of master.services) expect(screen.getByText(service.title)).toBeOnTheScreen();
    expect(screen.getByText(messages.master.ovAreas)).toBeOnTheScreen();
  });
});

describe('MasterDetailView — reviews section', () => {
  it('shows the latest three reviews and links to the rest', async () => {
    const master = await loadMaster(REVIEWED);
    await renderWithApp(<MasterDetailView master={master} />);
    const all = await screen.findByText(allReviews);
    expect(screen.getAllByLabelText(/yulduz/).length).toBeGreaterThanOrEqual(3);
    await fireEvent.press(all);
    expect(router.push).toHaveBeenCalledWith(`/masters/${REVIEWED}/reviews`);
  });

  it('asks a guest to sign in instead of offering to write', async () => {
    const master = await loadMaster(REVIEWED);
    expect(master.reviewAccess).toBe('SIGN_IN');
    await renderWithApp(<MasterDetailView master={master} />);
    expect(await screen.findByText(r.signIn)).toBeOnTheScreen();
    expect(screen.queryByText(r.write)).toBeNull();
  });

  it('tells a client who never contacted the master to contact first', async () => {
    await signInAs(PHONE.ownerNoContact);
    const master = await loadMaster(REVIEWED);
    expect(master.reviewAccess).toBe('CONTACT_FIRST');
    await renderWithApp(<MasterDetailView master={master} />);
    expect(await screen.findByText(r.contactFirst)).toBeOnTheScreen();
    expect(screen.queryByText(r.write)).toBeNull();
  });

  it('offers no review action to a master', async () => {
    await signInAs(PHONE.master);
    const own = await loadMaster(REVIEWED);
    const other = await loadMaster('u-master-2');
    expect(own.reviewAccess).toBe('OWN_PROFILE');
    expect(other.reviewAccess).toBe('NOT_CLIENT');
    await renderWithApp(<MasterDetailView master={other} />);
    await screen.findByText(allReviews);
    for (const label of [r.write, r.edit, r.signIn, r.contactFirst]) expect(screen.queryByText(label)).toBeNull();
  });

  it('lets a client who already reviewed edit that review', async () => {
    await signInAs(PHONE.ownerWithContact);
    const master = await loadMaster(REVIEWED);
    expect(master.reviewAccess).toBe('ALLOWED');
    expect(master.myReview?.mine).toBe(true);
    await renderWithApp(<MasterDetailView master={master} />);
    expect(await screen.findByText(r.edit)).toBeOnTheScreen();
  });
});

describe('review rules (mock API)', () => {
  const MASTER = 'u-master-4';

  it('refuses a review before contact, accepts it after, and keeps one review per client', async () => {
    const client = await signInAs(PHONE.ownerNoContact);
    const input = { score: 4 as const, text: 'Ishni vaqtida va toza bajardi.' };

    await expect(api().masters.review(MASTER, input)).rejects.toMatchObject({ status: 403 });

    await api().masters.contacted(MASTER);
    expect((await loadMaster(MASTER)).reviewAccess).toBe('ALLOWED');

    await expect(api().masters.review(MASTER, { score: 5, text: 'qisqa' })).rejects.toMatchObject({ status: 422 });

    const before = (await api().masters.reviews(MASTER)).total;
    const created = await api().masters.review(MASTER, input);
    expect(created).toMatchObject({ score: 4, mine: true, updatedAt: null });

    const updated = await api().masters.review(MASTER, { score: 2, text: 'Keyinroq kamchiliklar chiqdi.' });
    expect(updated.id).toBe(created.id);
    expect(updated.updatedAt).not.toBeNull();

    const page = await api().masters.reviews(MASTER);
    expect(page.total).toBe(before + 1);
    expect(page.items.filter((item) => item.mine)).toHaveLength(1);
    expect((await loadMaster(MASTER)).myReview?.score).toBe(2);
    expect(client.role).toBe('USER');
  });

  it('never lets a master review, even after contacting', async () => {
    await signInAs(PHONE.master);
    await api().masters.contacted('u-master-2');
    await expect(api().masters.review('u-master-2', { score: 5, text: 'Zo‘r usta, tavsiya qilaman.' })).rejects.toMatchObject({ status: 403 });
  });
});

describe('ReviewSheet', () => {
  const MASTER = 'u-master-5';
  // The report sheet also has a "Yuborish" button; the review sheet is mounted first.
  const reviewSubmit = () => screen.getAllByText(r.submit)[0]!;

  it('validates, then saves a new review through the API', async () => {
    await signInAs(PHONE.ownerWithContact);
    await api().masters.contacted(MASTER);
    const master = await loadMaster(MASTER);
    expect(master.reviewAccess).toBe('ALLOWED');
    expect(master.myReview).toBeNull();

    await renderWithApp(<MasterDetailView master={master} />);
    await fireEvent.press(await screen.findByText(r.write));
    await fireEvent.press(reviewSubmit());
    expect(await screen.findByText(r.errorScore)).toBeOnTheScreen();

    const group = screen.getByLabelText(r.scoreLabel);
    await fireEvent.press(within(group).getByLabelText(new RegExp(`^4 yulduz`)));
    await fireEvent.changeText(screen.getByPlaceholderText(r.textPlaceholder), 'Kran almashtirdi, hammasi joyida.');
    await fireEvent.press(reviewSubmit());

    await waitFor(async () => expect((await loadMaster(MASTER)).myReview?.score).toBe(4));
  });
});
