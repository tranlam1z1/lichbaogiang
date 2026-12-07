import { useApp } from './state/AppContext.jsx';
import HelpPage from './components/HelpPage.jsx';
import LessonsPage from './components/LessonsPage.jsx';
import LessonPlansPage from './components/LessonPlansPage.jsx';
import TimetableEditor from './components/TimetableEditor.jsx';
import WeekCalendar from './components/WeekCalendar.jsx';
import PpctTable from './components/PpctTable.jsx';
import ClassInfo from './components/ClassInfo.jsx';
import PlanSwitcher from './components/PlanSwitcher.jsx';
import UserBar from './components/UserBar.jsx';
import SaveStatus from './components/SaveStatus.jsx';
import ZaloSupport from './components/ZaloSupport.jsx';
import CreatorPage from './components/CreatorPage.jsx';
import { AnnouncementModal, AnnouncementSide, AnnouncementStrip, useAnnouncements } from './components/Announcements.jsx';

const TABS = [
  { id: 'help', label: 'Hướng dẫn sử dụng', short: 'Hướng dẫn', icon: '?' },
  // Theo thứ tự các bước trong hướng dẫn sử dụng (docs/HUONG_DAN_SU_DUNG.md).
  { id: 'info', label: 'Thông tin lớp', short: 'Lớp', icon: '⌂' },
  { id: 'timetable', label: 'Thời khóa biểu', short: 'TKB', icon: '▦' },
  { id: 'calendar', label: 'Lịch tuần', short: 'Lịch tuần', icon: '◷' },
  { id: 'lessons', label: 'Báo giảng', short: 'Báo giảng', icon: '✎' },
  { id: 'plans', label: 'Kho giáo án', short: 'Giáo án', icon: '▤' },
  { id: 'ppct', label: 'Phân phối chương trình', short: 'PPCT', icon: '☰' },
  { id: 'creator', label: 'Liên hệ & ủng hộ', short: 'Đồng hành', icon: '♡' },
];

export default function App() {
  const { state, dispatch } = useApp();
  const { info, tab } = state;
  const announcements = useAnnouncements();

  return (
    <div className="app">
      <header className="masthead">
        <div className="masthead-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">{info.className || '—'}</span>
            <div>
              <h1>Kế hoạch giảng dạy</h1>
              <p className="brand-sub">
                {info.school} · Năm học {info.schoolYear}
              </p>
            </div>
            <PlanSwitcher />
            <SaveStatus />
            <UserBar />
          </div>
          <nav className="tabs" aria-label="Các mục">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab${tab === t.id ? ' is-active' : ''}`}
                aria-current={tab === t.id ? 'page' : undefined}
                onClick={() => dispatch({ type: 'SET_TAB', tab: t.id })}
              >
                <span className="tab-icon" aria-hidden="true">{t.icon}</span>
                <span className="tab-long">{t.label}</span>
                <span className="tab-short">{t.short}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="app-body">
        <AnnouncementSide side="left" items={announcements.left} />
        <main className="page">
          <AnnouncementStrip items={[...announcements.left, ...announcements.right]} />
          {tab === 'help' && <aside className="creator-invite"><div><strong>Cùng xây dựng những công cụ hữu ích cho thầy cô</strong><p>Góp ý, kết nối làm website, phần mềm hoặc mời tôi một ly cà phê.</p></div><button type="button" className="btn" onClick={() => dispatch({ type: 'SET_TAB', tab: 'creator' })}>Liên hệ & ủng hộ <span aria-hidden="true">↗</span></button></aside>}
          {tab === 'creator' && <CreatorPage />}
          {tab === 'help' && <HelpPage />}
          {tab === 'lessons' && <LessonsPage />}
          {tab === 'plans' && <LessonPlansPage />}
          {tab === 'timetable' && <TimetableEditor />}
          {tab === 'calendar' && <WeekCalendar />}
          {tab === 'ppct' && <PpctTable />}
          {tab === 'info' && <ClassInfo />}
        </main>
        <AnnouncementSide side="right" items={announcements.right} />
      </div>

      <ZaloSupport />
      <AnnouncementModal items={announcements.modals} onClose={announcements.dismissModals} />
    </div>
  );
}
