(function(){'use strict';window.React.Fragment=window.React.Fragment||function(p){return p.children};const m={"App":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const Showcase_1 = require("./components/Showcase");
const Upcoming_1 = require("./components/Upcoming");
const releases_1 = require("./utils/releases");
const BackgroundBackdrop_1 = require("./components/BackgroundBackdrop");
const CommunitySection_1 = require("./components/CommunitySection");
const Footer_1 = require("./components/Footer");
const Header_1 = require("./components/Header");
const Hero_1 = require("./components/Hero");
const ProjectModal_1 = require("./components/ProjectModal");
const ProjectsSection_1 = require("./components/ProjectsSection");
const hubLogic_1 = require("./utils/hubLogic");
const LANG_STORAGE_KEY = 'sst-nitokin-lang', THEME_STORAGE_KEY = 'sst-nitokin-theme';
function stored(key) { try {
    return localStorage.getItem(key);
}
catch {
    return null;
} }
class App extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { lang: (0, hubLogic_1.parseStoredLanguage)(stored(LANG_STORAGE_KEY)), theme: (0, hubLogic_1.parseStoredTheme)(stored(THEME_STORAGE_KEY)), selectedProjectId: null, releases: (0, releases_1.readCache)(), now: Date.now() };
        this.alive = false;
        this.timer = 0;
        this.clock = 0;
        this.refresh = () => (0, releases_1.refreshReleases)().then(data => { if (this.alive)
            this.setState({ releases: data }); });
        this.applyTheme = () => { const { lang, theme } = this.state; document.documentElement.classList.toggle('dark', theme === 'dark'); document.documentElement.lang = lang; try {
            localStorage.setItem(LANG_STORAGE_KEY, lang);
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        }
        catch { } };
        this.select = (selectedProjectId) => this.setState({ selectedProjectId });
        this.close = () => this.select(null);
    }
    componentDidMount() { this.alive = true; this.applyTheme(); this.refresh(); this.timer = window.setInterval(this.refresh, 300000); this.clock = window.setInterval(() => this.setState({ now: Date.now() }), 30000); }
    componentDidUpdate(_p, prev) { if (prev.theme !== this.state.theme || prev.lang !== this.state.lang)
        this.applyTheme(); }
    componentWillUnmount() { this.alive = false; window.clearInterval(this.timer); window.clearInterval(this.clock); }
    render() {
        const { lang, theme, selectedProjectId, releases, now } = this.state;
        const activeProject = (0, hubLogic_1.getProjectById)(selectedProjectId);
        return (react_1.default.createElement("div", { className: "relative flex min-h-screen flex-col text-slate-900 dark:text-slate-100" },
            react_1.default.createElement(BackgroundBackdrop_1.BackgroundBackdrop, null),
            react_1.default.createElement(Header_1.Header, { lang: lang, theme: theme, onToggleLang: () => this.setState(s => ({ lang: (0, hubLogic_1.getNextLanguage)(s.lang) })), onToggleTheme: () => this.setState(s => ({ theme: (0, hubLogic_1.getNextTheme)(s.theme) })) }),
            react_1.default.createElement("main", { className: "mx-auto w-full max-w-[1160px] flex-1 px-4 pb-8 sm:px-6 lg:px-8" },
                react_1.default.createElement(Hero_1.Hero, { lang: lang }),
                react_1.default.createElement(Showcase_1.Showcase, { lang: lang, onSelect: this.select }),
                react_1.default.createElement(ProjectsSection_1.ProjectsSection, { lang: lang, onSelectProject: this.select, releases: releases, now: now }),
                react_1.default.createElement(Upcoming_1.Upcoming, { lang: lang }),
                react_1.default.createElement(CommunitySection_1.CommunitySection, { lang: lang })),
            react_1.default.createElement(Footer_1.Footer, { lang: lang }),
            react_1.default.createElement(ProjectModal_1.ProjectModal, { project: activeProject, info: activeProject ? releases[activeProject.id] : undefined, now: now, lang: lang, onClose: this.close })));
    }
}
exports.default = App;

},"components/BackgroundBackdrop":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundBackdrop = BackgroundBackdrop;
const react_1 = __importDefault(require("react"));
const projects_1 = require("../data/projects");
function BackgroundBackdrop() {
    return (react_1.default.createElement("div", { "aria-hidden": "true", className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none" },
        react_1.default.createElement("div", { className: "\n          absolute inset-0\n          [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_24%,rgba(0,0,0,0.95)_52%,rgba(0,0,0,0.75)_100%)]\n          [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_24%,rgba(0,0,0,0.95)_52%,rgba(0,0,0,0.75)_100%)]\n        " },
            react_1.default.createElement("img", { src: projects_1.HERO_BACKGROUND_URL, alt: "", referrerPolicy: "no-referrer", className: "\n            h-full w-full object-cover object-[50%_88%]\n            scale-[1.45] origin-[50%_88%] translate-y-[4%]\n            opacity-55 transition-opacity duration-300\n            md:translate-x-[12%] md:scale-[1.38] md:origin-[55%_86%]\n            dark:opacity-45\n          " })),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 transition-opacity duration-300 dark:opacity-0\n          bg-[radial-gradient(ellipse_at_78%_48%,rgba(238,242,247,0.42)_0%,rgba(238,242,247,0.88)_60%,rgba(238,242,247,0.98)_100%)]\n        " }),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 transition-opacity duration-300 dark:opacity-0\n          bg-gradient-to-r from-[#eef2f7]/95 via-[#eef2f7]/72 to-[#eef2f7]/38\n        " }),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 transition-opacity duration-300 dark:opacity-0\n          bg-gradient-to-b from-[#eef2f7]/96 via-transparent to-[#eef2f7]/95\n        " }),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100\n          bg-[radial-gradient(ellipse_at_76%_46%,rgba(10,16,30,0.18)_0%,rgba(7,11,20,0.82)_60%,rgba(7,11,20,0.97)_100%)]\n        " }),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100\n          bg-gradient-to-r from-[#070b14]/94 via-[#070b14]/68 to-[#070b14]/25\n        " }),
        react_1.default.createElement("div", { className: "\n          absolute inset-0 opacity-0 transition-opacity duration-300 dark:opacity-100\n          bg-gradient-to-b from-[#070b14]/88 via-transparent to-[#070b14]/96\n        " })));
}

},"components/BrandMark":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandMark = void 0;
const react_1 = __importDefault(require("react"));
const projects_1 = require("../data/projects");
const SIZE_CLASSES = {
    sm: 'h-6 w-6',
    md: 'h-7 w-7',
    lg: 'h-9 w-9',
};
class BrandMark extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { failed: false };
    }
    render() {
        const { size = 'md', className = '' } = this.props;
        const { failed } = this.state;
        if (failed) {
            return (react_1.default.createElement("svg", { viewBox: "0 0 32 32", "aria-hidden": "true", className: `${SIZE_CLASSES[size]} shrink-0 ${className}` },
                react_1.default.createElement("polygon", { points: "0,18 32,0 32,7 0,25", fill: "#FACC15" }),
                react_1.default.createElement("polygon", { points: "0,27 32,9 32,16 0,34", fill: "#FACC15" })));
        }
        return (react_1.default.createElement("img", { src: projects_1.BRAND_LOGO_URL, alt: "SST NITOKIN", referrerPolicy: "no-referrer", onError: () => this.setState({ failed: true }), className: `${SIZE_CLASSES[size]} shrink-0 object-contain select-none ${className}` }));
    }
}
exports.BrandMark = BrandMark;

},"components/CommunitySection":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunitySection = CommunitySection;
const react_1 = __importDefault(require("react"));
const lucide_react_1 = require("lucide-react");
const projects_1 = require("../data/projects");
const translations_1 = require("../data/translations");
function CommunitySection({ lang }) {
    const copy = translations_1.UI_COPY[lang].community;
    const links = [
        {
            id: 'github',
            title: copy.githubTitle,
            desc: copy.githubDesc,
            href: projects_1.SOCIAL_LINKS.githubReleases,
            icon: react_1.default.createElement(lucide_react_1.Github, { className: "h-[18px] w-[18px]", "aria-hidden": "true" }),
        },
        {
            id: 'reddit',
            title: copy.redditTitle,
            desc: copy.redditDesc,
            href: projects_1.SOCIAL_LINKS.reddit,
            icon: react_1.default.createElement(lucide_react_1.MessageSquare, { className: "h-[18px] w-[18px]", "aria-hidden": "true" }),
        },
        {
            id: 'telegram',
            title: copy.telegramTitle,
            desc: copy.telegramDesc,
            href: projects_1.SOCIAL_LINKS.telegram,
            icon: react_1.default.createElement(lucide_react_1.Send, { className: "h-[17px] w-[17px]", "aria-hidden": "true" }),
        },
        {
            id: 'community',
            title: copy.communityTitle,
            desc: copy.communityDesc,
            href: projects_1.SOCIAL_LINKS.community,
            icon: react_1.default.createElement(lucide_react_1.Gamepad2, { className: "h-[18px] w-[18px]", "aria-hidden": "true" }),
        },
    ];
    return (react_1.default.createElement("section", { "aria-label": lang === 'ru' ? 'Ссылки и сообщество' : 'Links and community', className: "mt-8 space-y-5 sm:mt-10" },
        react_1.default.createElement("div", { className: "liquid-glass flex items-start gap-4 rounded-2xl px-5 py-4 sm:items-center sm:px-6 sm:py-5" },
            react_1.default.createElement("div", { className: "liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-amber-600 dark:text-amber-400" },
                react_1.default.createElement(lucide_react_1.MessageSquare, { className: "h-[18px] w-[18px]", "aria-hidden": "true" })),
            react_1.default.createElement("p", { className: "text-sm leading-relaxed text-slate-700 dark:text-slate-200" }, copy.feedbackPrompt)),
        react_1.default.createElement("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" }, links.map((item) => (react_1.default.createElement("a", { key: item.id, href: item.href, target: "_blank", rel: "noopener noreferrer", className: "liquid-glass liquid-glass-interactive group flex flex-col justify-between rounded-2xl p-4 sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" },
            react_1.default.createElement("div", { className: "flex items-center justify-between gap-2" },
                react_1.default.createElement("span", { className: "text-slate-800 dark:text-slate-100" }, item.icon),
                react_1.default.createElement(lucide_react_1.ArrowUpRight, { className: "h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400", "aria-hidden": "true" })),
            react_1.default.createElement("div", { className: "mt-4" },
                react_1.default.createElement("h3", { className: "font-display text-sm font-bold text-slate-900 dark:text-white" }, item.title),
                react_1.default.createElement("p", { className: "mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400" }, item.desc))))))));
}

},"components/Footer":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Footer = Footer;
const react_1 = __importDefault(require("react"));
const translations_1 = require("../data/translations");
function Footer({ lang }) {
    const copy = translations_1.UI_COPY[lang].footer;
    return (react_1.default.createElement("footer", { className: "mt-10 border-t border-slate-900/10 py-6 dark:border-white/10" },
        react_1.default.createElement("div", { className: "mx-auto flex w-full max-w-[1160px] flex-col items-start justify-between gap-2 px-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8" },
            react_1.default.createElement("span", { className: "font-display font-semibold text-slate-700 dark:text-slate-300" }, copy.copyright),
            react_1.default.createElement("span", null, copy.disclaimer))));
}

},"components/Header":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Header = Header;
const react_1 = __importDefault(require("react"));
const lucide_react_1 = require("lucide-react");
const projects_1 = require("../data/projects");
const translations_1 = require("../data/translations");
const BrandMark_1 = require("./BrandMark");
function RedditGlyph() {
    return (react_1.default.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.85", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", className: "h-[18px] w-[18px]" },
        react_1.default.createElement("circle", { cx: "12", cy: "14", r: "6" }),
        react_1.default.createElement("path", { d: "M12 8l1.6-4.2L17 4.6" }),
        react_1.default.createElement("circle", { cx: "18", cy: "5", r: "1.1" }),
        react_1.default.createElement("circle", { cx: "9.8", cy: "13.4", r: "0.8", fill: "currentColor", stroke: "none" }),
        react_1.default.createElement("circle", { cx: "14.2", cy: "13.4", r: "0.8", fill: "currentColor", stroke: "none" }),
        react_1.default.createElement("path", { d: "M9.7 16.2a3.6 3.6 0 0 0 4.6 0" }),
        react_1.default.createElement("path", { d: "M6.3 12.2a1.7 1.7 0 0 0-1.1 3" }),
        react_1.default.createElement("path", { d: "M17.7 12.2a1.7 1.7 0 0 1 1.1 3" })));
}
function Header({ lang, theme, onToggleLang, onToggleTheme }) {
    const copy = translations_1.UI_COPY[lang].header;
    return (react_1.default.createElement("header", { className: "w-full pt-5 pb-3 sm:pt-7 sm:pb-4" },
        react_1.default.createElement("div", { className: "mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" },
            react_1.default.createElement("a", { href: "#top", className: "group flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400" },
                react_1.default.createElement("div", { className: "liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-2" },
                    react_1.default.createElement(BrandMark_1.BrandMark, { size: "sm" })),
                react_1.default.createElement("div", { className: "flex flex-col leading-tight" },
                    react_1.default.createElement("span", { className: "font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap dark:text-white sm:text-lg" }, "SST \u039E NITOKIN"),
                    react_1.default.createElement("span", { className: "text-[11px] font-medium tracking-wide text-slate-600 whitespace-nowrap dark:text-slate-400" }, copy.subtitle))),
            react_1.default.createElement("nav", { "aria-label": lang === 'ru' ? 'Быстрые действия и ссылки' : 'Quick actions and links', className: "flex items-center gap-2 shrink-0" },
                react_1.default.createElement("button", { type: "button", onClick: onToggleLang, "aria-label": copy.langSwitchLabel, className: "liquid-glass-control flex h-10 min-w-[44px] cursor-pointer items-center justify-center rounded-xl px-3 font-display text-xs font-bold tracking-wider text-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-100" }, lang === 'ru' ? 'EN' : 'RU'),
                react_1.default.createElement("button", { type: "button", onClick: onToggleTheme, "aria-label": theme === 'dark' ? copy.themeToLight : copy.themeToDark, title: theme === 'dark' ? copy.themeToLight : copy.themeToDark, className: "liquid-glass-control flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" }, theme === 'dark' ? (react_1.default.createElement(lucide_react_1.Sun, { className: "h-[18px] w-[18px] text-amber-400", "aria-hidden": "true" })) : (react_1.default.createElement(lucide_react_1.Moon, { className: "h-[18px] w-[18px] text-slate-700", "aria-hidden": "true" }))),
                react_1.default.createElement("a", { href: projects_1.SOCIAL_LINKS.github, target: "_blank", rel: "noopener noreferrer", "aria-label": "GitHub", title: "GitHub", className: "liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                    react_1.default.createElement(lucide_react_1.Github, { className: "h-[18px] w-[18px]", "aria-hidden": "true" })),
                react_1.default.createElement("a", { href: projects_1.SOCIAL_LINKS.reddit, target: "_blank", rel: "noopener noreferrer", "aria-label": "Reddit", title: "Reddit", className: "liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                    react_1.default.createElement(RedditGlyph, null)),
                react_1.default.createElement("a", { href: projects_1.SOCIAL_LINKS.telegram, target: "_blank", rel: "noopener noreferrer", "aria-label": "Telegram", title: "Telegram", className: "liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                    react_1.default.createElement(lucide_react_1.Send, { className: "h-[17px] w-[17px]", "aria-hidden": "true" })),
                react_1.default.createElement("a", { href: projects_1.SOCIAL_LINKS.community, target: "_blank", rel: "noopener noreferrer", "aria-label": copy.communityLabel, title: copy.communityLabel, className: "liquid-glass-control flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                    react_1.default.createElement(lucide_react_1.Gamepad2, { className: "h-[18px] w-[18px]", "aria-hidden": "true" }))))));
}

},"components/Hero":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hero = Hero;
const react_1 = __importDefault(require("react"));
const projects_1 = require("../data/projects");
const translations_1 = require("../data/translations");
const hubLogic_1 = require("../utils/hubLogic");
function Hero({ lang }) {
    const copy = translations_1.UI_COPY[lang].hero;
    const projectCountText = (0, hubLogic_1.formatProjectCountLabel)(projects_1.PROJECTS.length, lang);
    return (react_1.default.createElement("section", { id: "top", className: "pt-8 pb-8 sm:pt-12 sm:pb-10" },
        react_1.default.createElement("div", { className: "max-w-3xl" },
            react_1.default.createElement("div", { "aria-hidden": "true", className: "mb-4 h-[3px] w-9 rounded-full bg-amber-500 dark:bg-amber-400" }),
            react_1.default.createElement("h1", { className: "font-display font-extrabold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]", style: { fontSize: 'clamp(2rem, 4vw, 3.15rem)', lineHeight: 1.08 } }, copy.title),
            react_1.default.createElement("p", { className: "mt-3 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg" }, copy.subtitle),
            react_1.default.createElement("div", { className: "mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm" },
                react_1.default.createElement("span", { className: "font-mono-tabular font-semibold text-slate-800 dark:text-slate-200 whitespace-nowrap" }, projectCountText),
                react_1.default.createElement("span", { "aria-hidden": "true", className: "text-slate-400 dark:text-slate-600" }, "\u00B7"),
                react_1.default.createElement("span", { className: "whitespace-nowrap" }, copy.indicators.free),
                react_1.default.createElement("span", { "aria-hidden": "true", className: "hidden text-slate-400 sm:inline dark:text-slate-600" }, "\u00B7"),
                react_1.default.createElement("span", { className: "w-full whitespace-nowrap sm:w-auto" }, copy.indicators.openSource)))));
}

},"components/ProjectCard":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectCard = ProjectCard;
const react_1 = __importDefault(require("react"));
const lucide_react_1 = require("lucide-react");
const translations_1 = require("../data/translations");
const hubLogic_1 = require("../utils/hubLogic");
const releases_1 = require("../utils/releases");
const BrandMark_1 = require("./BrandMark");
function ProjectCard({ project, lang, onSelect, info, now }) {
    const copy = translations_1.UI_COPY[lang].projectsSection;
    const badgeText = info?.tag || (0, hubLogic_1.getProjectBadgeText)(project, lang);
    const exe = (0, releases_1.exeAsset)(info);
    const marker = (0, releases_1.releaseMarker)(info, now);
    const { visible, remainingCount } = (0, hubLogic_1.getCardPreviewFeatures)(project, lang, 5);
    return (react_1.default.createElement("article", { "data-testid": `project-card-${project.id}`, onClick: e => { if (!e.target.closest('a,button'))
            onSelect(project.id); }, className: "liquid-glass liquid-glass-interactive cursor-pointer flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6" },
        react_1.default.createElement("div", null,
            react_1.default.createElement("div", { className: "flex items-start justify-between gap-4" },
                react_1.default.createElement("div", { className: "flex items-center gap-3" },
                    react_1.default.createElement("div", { className: "liquid-glass-control flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-2" },
                        react_1.default.createElement(BrandMark_1.BrandMark, { size: "sm" })),
                    react_1.default.createElement("div", { className: "text-xs font-medium text-slate-500 dark:text-slate-400" },
                        react_1.default.createElement("span", null, project.category[lang]))),
                react_1.default.createElement("div", { className: "flex flex-col items-end gap-1 min-w-0" },
                    react_1.default.createElement("div", { className: "release-version-row" }, marker && react_1.default.createElement("span", { className: "release-marker release-marker-" + marker.toLowerCase(), title: marker === "NEW" ? (lang === "ru" ? "Новый проект" : "New project") : (lang === "ru" ? "Обновление" : "Update") }, marker), react_1.default.createElement("span", { className: `font-mono-tabular text-xs font-semibold whitespace-nowrap ${project.version
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-slate-600 dark:text-slate-300'}` }, badgeText)),
                    react_1.default.createElement("time", { className: "project-time", dateTime: info?.date || undefined, title: info?.date ? new Date(info.date).toLocaleString(lang) : undefined }, (0, releases_1.releaseLabel)(info, lang, now)))),
            react_1.default.createElement("div", { className: "mt-4" },
                react_1.default.createElement("h3", { className: "font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl" },
                    react_1.default.createElement("button", { type: "button", onClick: () => onSelect(project.id), className: "cursor-pointer text-left transition-colors hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:hover:text-amber-400" }, project.title)),
                react_1.default.createElement("div", { className: "mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400" },
                    react_1.default.createElement("span", { className: 'inline-block h-1.5 w-1.5 rounded-full ' + (info?.tag ? 'bg-emerald-500' : 'bg-amber-400') }),
                    info?.tag ? (info.kind === 'updated' ? (lang === 'ru' ? 'Обновлено' : 'Updated') : (lang === 'ru' ? 'Опубликовано' : 'Published')) : (lang === 'ru' ? 'Готовится публикация' : 'Preparing release'),
                    info?.tag && project.version && !project.version.startsWith(info.tag) && react_1.default.createElement("span", null,
                        "\u00B7 ",
                        lang === 'ru' ? 'Новая версия: ' : 'Preview: ',
                        project.version)),
                react_1.default.createElement("p", { className: "mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300" }, project.summary[lang])),
            react_1.default.createElement("ul", { className: "mt-4 space-y-1.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300" }, visible.map((feature) => (react_1.default.createElement("li", { key: feature, className: "flex items-start gap-2" },
                react_1.default.createElement(lucide_react_1.Check, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400", "aria-hidden": "true" }),
                react_1.default.createElement("span", null, feature))))),
            remainingCount > 0 && (react_1.default.createElement("p", { className: "mt-2.5 text-xs font-medium text-slate-500 dark:text-slate-400" }, copy.moreFeatures(remainingCount))),
            project.authors && (react_1.default.createElement("p", { className: "mt-3 text-xs text-slate-500 dark:text-slate-400" },
                react_1.default.createElement("span", { className: "font-medium text-slate-700 dark:text-slate-300" },
                    copy.authorsLabel,
                    ":"),
                ' ',
                project.authors[lang]))),
        react_1.default.createElement("div", { className: "mt-5 flex items-center justify-between flex-wrap gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10" },
            react_1.default.createElement("button", { type: "button", onClick: () => onSelect(project.id), "aria-label": `${copy.detailsButton}: ${project.title}`, className: "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0" },
                react_1.default.createElement("span", null, copy.detailsButton),
                react_1.default.createElement(lucide_react_1.ChevronRight, { className: "h-3.5 w-3.5", "aria-hidden": "true" })),
            react_1.default.createElement("div", { className: "flex items-center gap-2 flex-wrap" },
                exe && react_1.default.createElement("a", { className: "liquid-glass-control inline-flex min-h-10 items-center rounded-xl px-3 text-xs font-medium", href: exe.browser_download_url }, lang === 'ru' ? 'Скачать' : 'Download'),
                info?.exists ? react_1.default.createElement("a", { href: project.releasesUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": `${copy.releasesButton}: ${project.title}`, className: "liquid-glass-control inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                    react_1.default.createElement(lucide_react_1.Github, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                    react_1.default.createElement("span", null, copy.githubButton),
                    react_1.default.createElement(lucide_react_1.ArrowUpRight, { className: "h-3 w-3 opacity-65", "aria-hidden": "true" })) : react_1.default.createElement("span", { className: "release-pending text-xs" }, lang === 'ru' ? 'Скоро на GitHub' : 'Coming to GitHub')))));
}

},"components/ProjectModal":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectModal = void 0;
const react_1 = __importDefault(require("react"));
const lucide_react_1 = require("lucide-react");
const projects_1 = require("../data/projects");
const releases_1 = require("../utils/releases");
const translations_1 = require("../data/translations");
const hubLogic_1 = require("../utils/hubLogic");
const BrandMark_1 = require("./BrandMark");
class ProjectModal extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.closeButton = null;
        this.panel = null;
        this.previous = null;
        this.overflow = '';
        this.active = false;
        this.keyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                this.props.onClose();
            }
            if (event.key === 'Tab' && this.panel) {
                const items = Array.from(this.panel.querySelectorAll('a[href],button:not([disabled]),summary,[tabindex="0"]'));
                const first = items[0], last = items[items.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last?.focus();
                }
                else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first?.focus();
                }
            }
        };
    }
    activate() { if (this.active)
        return; this.active = true; this.previous = document.activeElement; this.overflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; this.closeButton?.focus(); window.addEventListener('keydown', this.keyDown); }
    deactivate() { if (!this.active)
        return; this.active = false; document.body.style.overflow = this.overflow; window.removeEventListener('keydown', this.keyDown); this.previous?.focus(); }
    componentDidMount() { if (this.props.project)
        this.activate(); }
    componentDidUpdate(prev) { if (this.props.project && !prev.project)
        this.activate(); if (!this.props.project && prev.project)
        this.deactivate(); }
    componentWillUnmount() { this.deactivate(); }
    render() {
        const { project, lang, onClose, info, now } = this.props;
        if (!project)
            return null;
        const modalCopy = translations_1.UI_COPY[lang].modal;
        const sectionCopy = translations_1.UI_COPY[lang].projectsSection;
        const badgeText = info?.tag || (0, hubLogic_1.getProjectBadgeText)(project, lang);
        const exe = (0, releases_1.exeAsset)(info), source = (0, releases_1.sourceAsset)(info);
        return (react_1.default.createElement("div", { role: "dialog", "aria-modal": "true", "aria-labelledby": "modal-project-title", className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" },
            react_1.default.createElement("div", { "aria-hidden": "true", onClick: onClose, className: "fixed inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity dark:bg-[#04070e]/75" }),
            react_1.default.createElement("div", { ref: el => { this.panel = el; }, className: "liquid-glass-modal relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl" },
                react_1.default.createElement("div", { className: "flex items-start justify-between gap-4 border-b border-slate-900/10 p-5 dark:border-white/10 sm:p-6" },
                    react_1.default.createElement("div", { className: "flex items-center gap-3.5" },
                        react_1.default.createElement("div", { className: "liquid-glass-control flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-2" },
                            react_1.default.createElement(BrandMark_1.BrandMark, { size: "md" })),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("div", { className: "flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs" },
                                react_1.default.createElement("span", { className: "font-medium text-slate-600 dark:text-slate-400" }, project.category[lang]),
                                react_1.default.createElement("span", { "aria-hidden": "true", className: "text-slate-400 dark:text-slate-600" }, "\u00B7"),
                                react_1.default.createElement("span", { className: `font-mono-tabular font-semibold ${project.version
                                        ? 'text-amber-700 dark:text-amber-400'
                                        : 'text-slate-700 dark:text-slate-300'}` }, badgeText)),
                            react_1.default.createElement("h2", { id: "modal-project-title", className: "mt-1 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl" }, project.title))),
                    react_1.default.createElement("button", { ref: el => { this.closeButton = el; }, type: "button", onClick: onClose, "aria-label": modalCopy.closeLabel, className: "liquid-glass-control flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-200" },
                        react_1.default.createElement(lucide_react_1.X, { className: "h-[18px] w-[18px]", "aria-hidden": "true" }))),
                react_1.default.createElement("div", { className: "overflow-y-auto p-5 sm:p-6" },
                    react_1.default.createElement("p", { className: "text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]" }, project.description[lang]),
                    react_1.default.createElement("a", { href: projects_1.SCREENSHOTS[project.id], target: "_blank", rel: "noopener noreferrer", className: "mt-4 block" },
                        react_1.default.createElement("img", { className: "modal-screenshot", src: projects_1.SCREENSHOTS[project.id], alt: project.title })),
                    react_1.default.createElement("p", { className: "mt-2 project-time", style: { textAlign: 'left' } },
                        (0, releases_1.releaseLabel)(info, lang, now),
                        info?.date ? ' · ' + new Date(info.date).toLocaleString(lang) : ''),
                    info?.tag && project.version && !project.version.startsWith(info.tag) && react_1.default.createElement("p", { className: "mt-2 text-xs text-slate-500 dark:text-slate-400" },
                        lang === 'ru' ? 'На скриншоте показана версия в разработке: ' : 'Preview shows development build: ',
                        project.version),
                    react_1.default.createElement("dl", { className: "mt-4 flex flex-wrap gap-x-8 gap-y-2 border-y border-slate-900/10 py-3.5 text-xs dark:border-white/10" },
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", { className: "text-slate-500 dark:text-slate-400" }, sectionCopy.compatibilityLabel),
                            react_1.default.createElement("dd", { className: "mt-0.5 font-medium text-slate-900 dark:text-slate-100" }, project.compatibility[lang])),
                        project.authors && (react_1.default.createElement("div", null,
                            react_1.default.createElement("dt", { className: "text-slate-500 dark:text-slate-400" }, sectionCopy.authorsLabel),
                            react_1.default.createElement("dd", { className: "mt-0.5 font-medium text-slate-900 dark:text-slate-100" }, project.authors[lang])))),
                    react_1.default.createElement("details", { className: "mt-5 liquid-glass-control rounded-xl p-3" },
                        react_1.default.createElement("summary", { className: "cursor-pointer font-display text-sm font-semibold text-slate-900 dark:text-slate-100" }, modalCopy.allFeaturesTitle),
                        react_1.default.createElement("ul", { className: "mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-[13px] leading-snug text-slate-700 dark:text-slate-200 sm:grid-cols-2" }, project.features[lang].map((feature) => (react_1.default.createElement("li", { key: feature, className: "flex items-start gap-2" },
                            react_1.default.createElement(lucide_react_1.Check, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400", "aria-hidden": "true" }),
                            react_1.default.createElement("span", null, feature)))))),
                    !!info?.assets.length && react_1.default.createElement("details", { className: "mt-3 liquid-glass-control rounded-xl p-3" },
                        react_1.default.createElement("summary", { className: "cursor-pointer text-sm font-semibold" }, lang === 'ru' ? 'Файлы релиза' : 'Release assets'),
                        react_1.default.createElement("ul", { className: "mt-3 space-y-2" }, info.assets.map(a => react_1.default.createElement("li", { key: a.name, className: "text-xs" },
                            react_1.default.createElement("a", { className: "break-all hover:underline", href: a.browser_download_url }, a.name),
                            a.size > 0 ? ' · ' + (a.size / 1048576).toFixed(1) + ' MB' : ''))))),
                react_1.default.createElement("div", { className: "flex flex-wrap items-center justify-end gap-3 border-t border-slate-900/10 p-5 dark:border-white/10 sm:px-6 sm:py-4" },
                    source && react_1.default.createElement("a", { href: source.browser_download_url, className: "liquid-glass-control rounded-xl px-4 py-3 text-xs font-semibold" }, lang === 'ru' ? 'Исходники + сборщик' : 'Source + builder'),
                    exe && react_1.default.createElement("a", { href: exe.browser_download_url, className: "rounded-xl bg-amber-400 px-4 py-3 text-xs font-bold text-slate-950" }, lang === 'ru' ? 'Скачать EXE' : 'Download EXE'),
                    info?.exists ? react_1.default.createElement(react_1.default.Fragment, null,
                        react_1.default.createElement("a", { href: project.githubUrl, target: "_blank", rel: "noopener noreferrer", className: "liquid-glass-control inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 dark:text-slate-100" },
                            react_1.default.createElement(lucide_react_1.Github, { className: "h-4 w-4", "aria-hidden": "true" }),
                            react_1.default.createElement("span", null, modalCopy.openGithub),
                            react_1.default.createElement(lucide_react_1.ArrowUpRight, { className: "h-3.5 w-3.5 opacity-65", "aria-hidden": "true" })),
                        react_1.default.createElement("a", { href: project.releasesUrl, target: "_blank", rel: "noopener noreferrer", className: "inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" },
                            react_1.default.createElement(lucide_react_1.Download, { className: "h-4 w-4", "aria-hidden": "true" }),
                            react_1.default.createElement("span", null, modalCopy.openReleases))) : react_1.default.createElement("span", { className: "release-pending text-sm" }, lang === 'ru' ? 'Релиз готовится' : 'Release pending')))));
    }
}
exports.ProjectModal = ProjectModal;

},"components/ProjectsSection":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectsSection = ProjectsSection;
const react_1 = __importDefault(require("react"));
const projects_1 = require("../data/projects");
const translations_1 = require("../data/translations");
const ProjectCard_1 = require("./ProjectCard");
function ProjectsSection({ lang, onSelectProject, releases, now }) {
    const copy = translations_1.UI_COPY[lang].projectsSection;
    return (react_1.default.createElement("section", { "aria-labelledby": "projects-heading", className: "py-2 sm:py-4" },
        react_1.default.createElement("div", { className: "mb-6 flex items-center gap-4" },
            react_1.default.createElement("div", { className: "flex items-baseline gap-2.5 shrink-0" },
                react_1.default.createElement("h2", { id: "projects-heading", className: "font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl" }, copy.title),
                react_1.default.createElement("span", { "aria-label": `${copy.countLabel}: ${projects_1.PROJECTS.length}`, className: "font-mono-tabular text-xs font-semibold text-amber-600 dark:text-amber-400" }, String(projects_1.PROJECTS.length).padStart(2, '0'))),
            react_1.default.createElement("div", { "aria-hidden": "true", className: "h-px flex-1 bg-slate-900/12 dark:bg-white/12" })),
        react_1.default.createElement("div", { className: "grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6" }, projects_1.PROJECTS.map((project) => (react_1.default.createElement(ProjectCard_1.ProjectCard, { key: project.id, project: project, info: releases[project.id], now: now, lang: lang, onSelect: onSelectProject }))))));
}

},"components/Showcase":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Showcase = void 0;
const react_1 = __importDefault(require("react"));
const lucide_react_1 = require("lucide-react");
const projects_1 = require("../data/projects");
const BrandMark_1 = require("./BrandMark");
class Showcase extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { index: 1, paused: false, hover: false, focused: false };
        this.timer = 0;
        this.start = null;
        this.move = (d) => this.setState(s => ({ index: (s.index + d + projects_1.PROJECTS.length) % projects_1.PROJECTS.length }));
    }
    componentDidMount() { this.timer = window.setInterval(() => { const { paused, hover, focused } = this.state; if (!paused && !hover && !focused && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        this.move(1); }, 6500); }
    componentWillUnmount() { window.clearInterval(this.timer); }
    render() {
        const { lang, onSelect } = this.props, { index, paused } = this.state, p = projects_1.PROJECTS[index], move = this.move;
        return react_1.default.createElement("section", { className: "showcase liquid-glass", "aria-label": lang === 'ru' ? 'Скриншоты проектов' : 'Project screenshots', onMouseEnter: () => this.setState({ hover: true }), onMouseLeave: () => this.setState({ hover: false }), onFocus: () => this.setState({ focused: true }), onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget))
                this.setState({ focused: false }); }, onKeyDown: e => { if (e.key === 'ArrowLeft') {
                e.preventDefault();
                move(-1);
            } if (e.key === 'ArrowRight') {
                e.preventDefault();
                move(1);
            } } },
            react_1.default.createElement("div", { className: "showcase-head" },
                react_1.default.createElement("span", null, lang === 'ru' ? 'Наши разработки' : 'Our projects'),
                react_1.default.createElement("div", { className: "showcase-nav" },
                    react_1.default.createElement("span", { className: "font-mono-tabular" },
                        String(index + 1).padStart(2, '0'),
                        " / 04"),
                    react_1.default.createElement("button", { className: "liquid-glass-control carousel-control", "aria-label": lang === 'ru' ? 'Предыдущий слайд' : 'Previous slide', onClick: () => move(-1) },
                        react_1.default.createElement(lucide_react_1.ChevronLeft, { size: 17 })),
                    react_1.default.createElement("button", { className: "liquid-glass-control carousel-control", "aria-label": lang === 'ru' ? 'Следующий слайд' : 'Next slide', onClick: () => move(1) },
                        react_1.default.createElement(lucide_react_1.ChevronRight, { size: 17 })),
                    react_1.default.createElement("button", { className: "liquid-glass-control carousel-control", "aria-label": paused ? (lang === 'ru' ? 'Включить автопрокрутку' : 'Play carousel') : (lang === 'ru' ? 'Пауза' : 'Pause carousel'), onClick: () => this.setState(s => ({ paused: !s.paused })) }, paused ? react_1.default.createElement(lucide_react_1.Play, { size: 14 }) : react_1.default.createElement(lucide_react_1.Pause, { size: 14 })))),
            react_1.default.createElement("div", { className: "showcase-main", onTouchStart: e => { this.start = e.touches[0].clientX; }, onTouchEnd: e => { if (this.start !== null) {
                    const dx = e.changedTouches[0].clientX - this.start;
                    if (Math.abs(dx) > 45)
                        move(dx > 0 ? -1 : 1);
                    this.start = null;
                } } },
                react_1.default.createElement("div", { className: "showcase-copy" },
                    react_1.default.createElement("div", { className: "showcase-kicker" },
                        react_1.default.createElement(BrandMark_1.BrandMark, { size: "sm" }),
                        react_1.default.createElement("span", null, p.category[lang])),
                    react_1.default.createElement("h2", null, p.title),
                    react_1.default.createElement("p", null, p.summary[lang]),
                    react_1.default.createElement("span", { className: "showcase-version font-mono-tabular" }, p.version),
                    react_1.default.createElement("button", { className: "showcase-details", onClick: () => onSelect(p.id) },
                        lang === 'ru' ? 'Подробнее' : 'Details',
                        " ",
                        react_1.default.createElement(lucide_react_1.ChevronRight, { size: 16 }))),
                react_1.default.createElement("button", { className: "showcase-picture", "aria-label": `${lang === 'ru' ? 'Открыть проект' : 'Open project'} ${p.title}`, onClick: () => onSelect(p.id) },
                    react_1.default.createElement("img", { key: p.id, src: projects_1.SCREENSHOTS[p.id], alt: p.title, draggable: false }))),
            react_1.default.createElement("div", { className: "showcase-dots" }, projects_1.PROJECTS.map((item, i) => react_1.default.createElement("button", { key: item.id, className: index === i ? 'active' : '', "aria-label": item.title, "aria-current": index === i ? 'true' : undefined, onClick: () => this.setState({ index: i }) }))));
    }
}
exports.Showcase = Showcase;

},"components/Upcoming":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Upcoming = Upcoming;
const react_1 = __importDefault(require("react"));
function Upcoming({ lang }) { const titles = lang === 'ru' ? ['PCM 25 Russian Localization', 'PCM 24 Russian Localization', 'Трейнеры для предыдущих PCM', 'Другие локализации и модификации'] : ['PCM 25 Russian Localization', 'PCM 24 Russian Localization', 'Trainers for earlier PCM games', 'Other localizations and modifiers']; return react_1.default.createElement("section", { className: "mt-9" },
    react_1.default.createElement("div", { className: "mb-4 flex items-center gap-4" },
        react_1.default.createElement("h2", { className: "font-display text-lg font-bold sm:text-xl" }, lang === 'ru' ? 'Предстоящие проекты' : 'Upcoming projects'),
        react_1.default.createElement("div", { className: "h-px flex-1 bg-slate-900/12 dark:bg-white/12" })),
    react_1.default.createElement("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" }, titles.map(t => react_1.default.createElement("div", { key: t, className: "liquid-glass rounded-xl p-4" },
        react_1.default.createElement("div", { className: "text-sm font-semibold" }, t),
        react_1.default.createElement("div", { className: "mt-2 text-xs text-slate-500 dark:text-slate-400" },
            "\u25CB ",
            lang === 'ru' ? 'На рассмотрении' : 'Under consideration'))))); }

},"data/projects":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROJECTS = exports.SOCIAL_LINKS = exports.SCREENSHOTS = exports.HERO_BACKGROUND_URL = exports.BRAND_LOGO_URL = void 0;
exports.BRAND_LOGO_URL = './assets/brand.png';
exports.HERO_BACKGROUND_URL = './assets/cycling-background.webp';
exports.SCREENSHOTS = {
    'pcm26-ru-loc': './assets/screenshots/localization.webp',
    'pcm26-trainer': './assets/screenshots/trainer.webp',
    'pcm26-race-modifier': './assets/screenshots/race-modifier.webp',
    'pcm26-ru-flag-fix': './assets/screenshots/flag-fix.webp',
    'pcm-editor-pro': 'https://raw.githubusercontent.com/difrednitokin-dotcom/PCM-Editor-Pro/main/screenshots/01-dashboard.webp',
};
exports.SOCIAL_LINKS = {
    github: 'https://github.com/difrednitokin-dotcom',
    githubReleases: 'https://github.com/difrednitokin-dotcom?tab=repositories',
    reddit: 'https://www.reddit.com/r/procyclingmanager/',
    telegram: 'https://t.me/Tinnikos',
    community: 'https://pcm-online.net.ru/',
};
exports.PROJECTS = [
    {
        id: 'pcm-editor-pro',
        order: 5,
        title: 'PCM Editor Pro',
        category: { ru: 'Редактор баз данных', en: 'Database Editor' },
        summary: { ru: 'Визуальный редактор гонщиков, команд и баз CDB.', en: 'Visual rider, team and CDB database editor.' },
        description: { ru: 'PCM Editor Pro by Tin Niko Ξ NITOKIN — отдельный редактор базы данных и карьеры Pro Cycling Manager 2026. Таблицы DBase Pro, карточки гонщиков и команд, поиск, редактирование записей и резервное копирование перед сохранением.', en: 'PCM Editor Pro by Tin Niko Ξ NITOKIN — a standalone database and career editor for Pro Cycling Manager 2026, featuring DBase Pro tables, visual rider and team profiles, search, record editing and backup-oriented saving.' },
        version: 'v1.0',
        statusNote: null,
        authors: { ru: 'Tin Niko Ξ NITOKIN', en: 'Tin Niko Ξ NITOKIN' },
        compatibility: { ru: 'Pro Cycling Manager 2026 · Windows x64', en: 'Pro Cycling Manager 2026 · Windows x64' },
        features: { ru: ['Просмотр и редактирование таблиц CDB.', 'Отдельные визуальные карточки гонщиков и команд.', 'Поиск и фильтрация записей.', 'Инструменты редактирования карьеры.', 'Резервное копирование перед изменениями.', 'Автоматическая загрузка актуальной версии с GitHub Releases.'], en: ['Browse and edit CDB tables.', 'Dedicated visual rider and team profiles.', 'Search and filter records.', 'Career editing tools.', 'Backup-oriented workflow.', 'Latest release automatically fetched from GitHub.'] },
        githubUrl: 'https://github.com/difrednitokin-dotcom/PCM-Editor-Pro',
        releasesUrl: 'https://github.com/difrednitokin-dotcom/PCM-Editor-Pro/releases',
    },
    {
        id: 'pcm26-ru-loc',
        order: 1,
        title: 'PCM 26 Russian Localization',
        category: {
            ru: 'Локализация',
            en: 'Localization',
        },
        summary: {
            ru: 'Русификатор Pro Cycling Manager 26.',
            en: 'Russian localization package for Pro Cycling Manager 26.',
        },
        description: {
            ru: 'Полная русскоязычная локализация интерфейса, карьерных режимов, характеристик гонщиков, тренировок, контрактов и внутриигровых событий с безопасной установкой и проверкой целостности.',
            en: 'Complete Russian localization covering menus, career modes, rider attributes, training, contracts, and in-game events with safe installation and SHA-256 verification.',
        },
        version: 'v1.7',
        statusNote: null,
        authors: {
            ru: 'Tin Niko и сообщество PCM USSR',
            en: 'Tin Niko and the PCM USSR community',
        },
        compatibility: {
            ru: 'Steam и автономные версии игры',
            en: 'Steam and standalone game editions',
        },
        features: {
            ru: [
                '5 562 переведённые записи.',
                'Перевод интерфейса и меню.',
                'Перевод режимов карьеры.',
                'Перевод характеристик гонщиков.',
                'Перевод тренировок, контрактов и событий.',
                'Поддержка кириллицы.',
                'Автоматический поиск игры.',
                'Установка, обновление и удаление перевода.',
                'Резервное копирование оригинальных файлов.',
                'Проверка целостности SHA-256.',
                'Светлая и тёмная темы.',
                'Поддержка Steam и автономных версий игры.',
            ],
            en: [
                '5,562 translated entries.',
                'Interface and menu translation.',
                'Career modes translation.',
                'Rider attributes translation.',
                'Training, contracts, and events translation.',
                'Full Cyrillic character support.',
                'Automatic game folder detection.',
                'Install, update, and uninstall localization.',
                'Automatic backup of original files.',
                'SHA-256 integrity verification.',
                'Light and dark UI themes.',
                'Support for Steam and standalone game versions.',
            ],
        },
        githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian',
        releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases',
    },
    {
        id: 'pcm26-trainer',
        order: 2,
        title: 'PCM 26 Trainer',
        category: {
            ru: 'Трейнер и редактор',
            en: 'Trainer & Editor',
        },
        summary: {
            ru: 'Многофункциональный трейнер и расширенный редактор карьеры.',
            en: 'Multifunctional trainer and extended career database editor.',
        },
        description: {
            ru: 'Инструмент для тонкого управления состоянием гонщиков и редактирования баз данных CDB в командной карьере и режиме Pro Cyclist с готовыми пресетами и резервным копированием сохранений.',
            en: 'Comprehensive utility for managing rider condition and editing CDB career databases across Team Career and Pro Cyclist modes with presets and save backups.',
        },
        version: 'v0.9.8 Beta',
        statusNote: null,
        authors: null,
        compatibility: {
            ru: 'Pro Cyclist и командная карьера',
            en: 'Pro Cyclist and Team Career modes',
        },
        features: {
            ru: [
                'Управление физическим состоянием гонщиков.',
                'Управление формой, усталостью и свежестью.',
                'Управление выносливостью и запасом сил.',
                'Управление опытом и развитием гонщиков.',
                'Управление потенциалом.',
                'Поддержка Pro Cyclist.',
                'Поддержка командной карьеры.',
                'Управление всей командой.',
                'Готовые пресеты.',
                'Расширенный редактор базы данных CDB.',
                'Редактирование гонщиков, команд и контрактов.',
                'Резервное копирование сохранений.',
                'Автоматическое определение игры.',
                'Многоязычный интерфейс.',
                'Светлая и тёмная темы.',
                'Компактный режим.',
            ],
            en: [
                'Rider physical condition management.',
                'Form, fatigue, and freshness control.',
                'Stamina and energy reserve control.',
                'Experience and rider progression control.',
                'Potential rating management.',
                'Pro Cyclist mode support.',
                'Team Career mode support.',
                'Full team management.',
                'Built-in ready-to-use presets.',
                'Extended CDB database editor.',
                'Edit riders, teams, and contracts.',
                'Save file backup utility.',
                'Automatic game detection.',
                'Multilingual user interface.',
                'Light and dark UI themes.',
                'Compact window mode.',
            ],
        },
        githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer',
        releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases',
    },
    {
        id: 'pcm26-race-modifier',
        order: 3,
        title: 'PCM 26 Race Modifier',
        category: {
            ru: 'Модификатор гонки',
            en: 'Race Modifier',
        },
        summary: {
            ru: 'Отдельный модификатор механики гонки.',
            en: 'Dedicated standalone race mechanics modifier.',
        },
        description: {
            ru: 'Основная функция — расширение доступности команды «Сесть на колесо» за пределами стандартной дистанции активации. Предназначен для одиночной игры.',
            en: 'Primary function — extending the availability of the "Follow" / drafting command beyond its standard activation distance. Designed strictly for single-player.',
        },
        version: 'v0.18 Beta',
        statusNote: {
            ru: 'Только одиночная игра',
            en: 'Single-player only',
        },
        authors: null,
        compatibility: {
            ru: 'Одиночный режим гонки',
            en: 'Single-player race mode',
        },
        features: {
            ru: [
                'Ранняя активация следования за гонщиком.',
                'Настраиваемый множитель дистанции.',
                'Режим работы на всей дистанции.',
                'Управление модификацией во время гонки.',
                'Автоматическое определение игры.',
                'Компактный интерфейс.',
                'Закрепление окна поверх игры.',
                'Светлая и тёмная темы.',
                'Техническая диагностика.',
            ],
            en: [
                'Early activation of rider following.',
                'Configurable distance multiplier.',
                'Full-stage distance mode.',
                'Live modifier control during the race.',
                'Automatic game detection.',
                'Compact interface layout.',
                'Always-on-top window pinning.',
                'Light and dark UI themes.',
                'Technical diagnostics panel.',
            ],
        },
        githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier',
        releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases',
    },
    {
        id: 'pcm26-ru-flag-fix',
        order: 4,
        title: 'PCM 26 Russian Flag Fix',
        category: {
            ru: 'Утилита текстур',
            en: 'Texture Utility',
        },
        summary: {
            ru: 'Утилита восстановления национального флага российских гонщиков.',
            en: 'Utility for restoring the national flag of Russian riders.',
        },
        description: {
            ru: 'Автоматизированная утилита для замены белого флага на российский триколор через отдельный PAK-модуль с автоматической подготовкой декодера Oodle и проверкой целостности файлов.',
            en: 'Automated utility that replaces the blank white flag with the Russian tricolor via an isolated PAK package, handling Oodle decoding and file integrity checks automatically.',
        },
        version: 'v1.0.4',
        statusNote: null,
        authors: null,
        compatibility: {
            ru: 'Установка через отдельный PAK',
            en: 'Installed via isolated PAK package',
        },
        features: {
            ru: [
                'Замена белого флага на российский триколор.',
                'Автоматическое определение папки игры.',
                'Определение версии игры.',
                'Определение Steam Build ID при наличии.',
                'Обработка четырёх атласов игровых текстур.',
                'Установка через отдельный PAK.',
                'Автоматическая подготовка декодера Oodle.',
                'Проверка целостности файлов.',
                'Без перезаписи базовых архивов игры.',
            ],
            en: [
                'Replaces the blank white flag with the Russian tricolor.',
                'Automatic game directory detection.',
                'Automatic game version detection.',
                'Steam Build ID detection when available.',
                'Processes four in-game texture atlases.',
                'Clean installation via an isolated PAK.',
                'Automatic Oodle decoder preparation.',
                'File integrity verification.',
                'Without overwriting original base game archives.',
            ],
        },
        githubUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix',
        releasesUrl: 'https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases',
    },
];

},"data/translations":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UI_COPY = void 0;
exports.UI_COPY = {
    ru: {
        header: {
            subtitle: 'Pro Cycling Manager Hub',
            communityLabel: 'Игровое сообщество',
            themeToLight: 'Включить светлую тему',
            themeToDark: 'Включить тёмную тему',
            langSwitchLabel: 'Переключить язык на английский',
        },
        hero: {
            title: 'Pro Cycling Manager Hub',
            subtitle: 'Русификаторы, трейнеры, модификации и инструменты для Pro Cycling Manager.',
            indicators: {
                free: 'Бесплатное распространение',
                openSource: 'Проекты на GitHub',
            },
        },
        projectsSection: {
            title: 'Готовые проекты',
            countLabel: 'Всего проектов',
            detailsButton: 'Подробнее',
            githubButton: 'GitHub',
            releasesButton: 'Скачать релиз',
            authorsLabel: 'Авторы',
            compatibilityLabel: 'Совместимость',
            featuresLabel: 'Ключевые особенности',
            moreFeatures: (count) => `И ещё ${count} в описании`,
            versionUnlisted: 'Релиз на GitHub',
        },
        modal: {
            closeLabel: 'Закрыть окно проекта',
            allFeaturesTitle: 'Полный список возможностей',
            openGithub: 'Репозиторий GitHub',
            openReleases: 'Релизы и загрузка',
        },
        community: {
            feedbackPrompt: 'Независимые фанатские инструменты для серии Pro Cycling Manager. Исходный код, релизы и обсуждения доступны на официальных площадках.',
            githubTitle: 'GitHub Releases',
            githubDesc: 'Все релизы, исходный код и история изменений',
            redditTitle: 'Reddit',
            redditDesc: 'Обсуждение и обратная связь',
            telegramTitle: 'Telegram',
            telegramDesc: 'Новости обновлений и связь с автором',
            communityTitle: 'Игровое сообщество',
            communityDesc: 'Обсуждения, руководства и поддержка игроков',
        },
        footer: {
            copyright: '© 2026 SST Ξ NITOKIN',
            disclaimer: 'Независимый фанатский проект · Только одиночная игра',
        },
    },
    en: {
        header: {
            subtitle: 'Pro Cycling Manager Hub',
            communityLabel: 'Gaming community',
            themeToLight: 'Switch to light theme',
            themeToDark: 'Switch to dark theme',
            langSwitchLabel: 'Switch language to Russian',
        },
        hero: {
            title: 'Pro Cycling Manager Hub',
            subtitle: 'Localizations, trainers, gameplay modifiers, and utilities for Pro Cycling Manager.',
            indicators: {
                free: 'Free distribution',
                openSource: 'Projects on GitHub',
            },
        },
        projectsSection: {
            title: 'Released Projects',
            countLabel: 'Total projects',
            detailsButton: 'Details',
            githubButton: 'GitHub',
            releasesButton: 'Download release',
            authorsLabel: 'Authors',
            compatibilityLabel: 'Compatibility',
            featuresLabel: 'Key features',
            moreFeatures: (count) => `+${count} more inside`,
            versionUnlisted: 'Available on GitHub',
        },
        modal: {
            closeLabel: 'Close project modal',
            allFeaturesTitle: 'Complete feature list',
            openGithub: 'GitHub Repository',
            openReleases: 'Releases & Downloads',
        },
        community: {
            feedbackPrompt: 'Independent fan-made tools for the Pro Cycling Manager series. Source code, releases, and community discussions are available across our official channels.',
            githubTitle: 'GitHub Releases',
            githubDesc: 'All releases, source code, and changelogs',
            redditTitle: 'Reddit',
            redditDesc: 'Community threads and feedback',
            telegramTitle: 'Telegram',
            telegramDesc: 'Release updates and direct contact',
            communityTitle: 'Gaming Community',
            communityDesc: 'Player guides, discussions, and support',
        },
        footer: {
            copyright: '© 2026 SST Ξ NITOKIN',
            disclaimer: 'Independent fan project · Single-player only',
        },
    },
};

},"main":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_dom_1 = require("react-dom");
const App_tsx_1 = __importDefault(require("./App.tsx"));
(0, react_dom_1.render)(react_1.default.createElement(App_tsx_1.default, null), document.getElementById('root'));

},"utils/hubLogic":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatProjectCountLabel = formatProjectCountLabel;
exports.getNextLanguage = getNextLanguage;
exports.getNextTheme = getNextTheme;
exports.getProjectById = getProjectById;
exports.getProjectBadgeText = getProjectBadgeText;
exports.getCardPreviewFeatures = getCardPreviewFeatures;
exports.parseStoredLanguage = parseStoredLanguage;
exports.parseStoredTheme = parseStoredTheme;
const projects_1 = require("../data/projects");
function formatProjectCountLabel(count, lang) {
    if (lang === 'en') {
        return `${count} ${count === 1 ? 'project' : 'projects'}`;
    }
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) {
        return `${count} проект`;
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return `${count} проекта`;
    }
    return `${count} проектов`;
}
function getNextLanguage(current) {
    return current === 'ru' ? 'en' : 'ru';
}
function getNextTheme(current) {
    return current === 'dark' ? 'light' : 'dark';
}
function getProjectById(id) {
    if (!id)
        return null;
    return projects_1.PROJECTS.find((p) => p.id === id) ?? null;
}
function getProjectBadgeText(project, lang) {
    if (project.version) {
        return project.version;
    }
    if (project.statusNote) {
        return project.statusNote[lang];
    }
    return project.category[lang];
}
function getCardPreviewFeatures(project, lang, limit = 5) {
    const list = project.features[lang];
    const visible = list.slice(0, limit);
    const remainingCount = Math.max(0, list.length - visible.length);
    return { visible, remainingCount };
}
function parseStoredLanguage(value) {
    return value === 'en' ? 'en' : 'ru';
}
function parseStoredTheme(value) {
    return value === 'light' ? 'light' : 'dark';
}

},"utils/releases":function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.baseline = exports.emptyRelease = exports.REPOS = void 0;
exports.readCache = readCache;
exports.formatRelative = formatRelative;
exports.releaseLabel = releaseLabel;
exports.releaseMarker = releaseMarker;
exports.dateFromRelease = dateFromRelease;
exports.refreshReleases = refreshReleases;
exports.exeAsset = exeAsset;
exports.sourceAsset = sourceAsset;
const projects_1 = require("../data/projects");
const OWNER = 'difrednitokin-dotcom';
exports.REPOS = { 'pcm26-ru-loc': 'sst-nitokin-pcm26-russian', 'pcm26-trainer': 'sst-nitokin-pcm26-trainer', 'pcm26-race-modifier': 'sst-nitokin-pcm26-race-modifier', 'pcm26-ru-flag-fix': 'sst-nitokin-pcm26-flag-fix', 'pcm-editor-pro': 'PCM-Editor-Pro' };
const CACHE = 'sst-pcm26-releases-v5';
const TTL = 5 * 60000;
exports.emptyRelease = { exists: false, tag: null, date: null, kind: null, assets: [], releaseUrl: null };
// Verified against GitHub Releases on 2026-12-07; used only when the API is unavailable.
exports.baseline = {
  "pcm-editor-pro": { "exists": true, "tag": "v1.0", "date": "2026-12-23T15:21:53Z", "kind": "published", "releaseUrl": "https://github.com/difrednitokin-dotcom/PCM-Editor-Pro/releases/tag/v1.0", "assets": [{ "name": "PCMEditorPro.exe", "browser_download_url": "https://github.com/difrednitokin-dotcom/PCM-Editor-Pro/releases/download/v1.0/PCMEditorPro.exe", "size": 8458240 }] },
  "pcm26-ru-loc": {
    "exists": true,
    "tag": "v1.7",
    "date": "2026-12-05T08:09:15Z",
    "kind": "updated",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/tag/v1.7",
    "assets": [
      {
        "name": "PCM26_NITOKIN_RU_Setup_v1.7.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/PCM26_NITOKIN_RU_Setup_v1.7.exe",
        "size": 35455111
      },
      {
        "name": "PCM26_RU_v1.7_Build.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/PCM26_RU_v1.7_Build.zip",
        "size": 48720707
      },
      {
        "name": "SHA256SUMS-v1.7.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-russian/releases/download/v1.7/SHA256SUMS-v1.7.txt",
        "size": 188
      }
    ]
  },
  "pcm26-trainer": {
    "exists": true,
    "tag": "v0.9.8",
    "date": "2026-12-07T19:20:09Z",
    "kind": "updated",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/tag/v0.9.8",
    "assets": [
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/SHA256SUMS.txt",
        "size": 110
      },
      {
        "name": "sst-nitokin-pcm26-trainer-v0.9.8-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/sst-nitokin-pcm26-trainer-v0.9.8-SOURCE.zip",
        "size": 750924
      },
      {
        "name": "SST_NITOKIN_PCM26_Trainer.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-trainer/releases/download/v0.9.8/SST_NITOKIN_PCM26_Trainer.exe",
        "size": 19949295
      }
    ]
  },
  "pcm26-race-modifier": {
    "exists": true,
    "tag": "v0.18",
    "date": "2026-12-07T19:10:53Z",
    "kind": "published",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/tag/v0.18",
    "assets": [
      {
        "name": "PCM26_Race_Modifier.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/PCM26_Race_Modifier.exe",
        "size": 6267528
      },
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/SHA256SUMS.txt",
        "size": 115
      },
      {
        "name": "sst-nitokin-pcm26-race-modifier-v0.18-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-race-modifier/releases/download/v0.18/sst-nitokin-pcm26-race-modifier-v0.18-SOURCE.zip",
        "size": 3014456
      }
    ]
  },
  "pcm26-ru-flag-fix": {
    "exists": true,
    "tag": "v1.0.4",
    "date": "2026-12-07T19:06:10Z",
    "kind": "published",
    "releaseUrl": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/tag/v1.0.4",
    "assets": [
      {
        "name": "PCM26_NITOKIN_Russian_Flag_Fix_v1.0.4.exe",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/PCM26_NITOKIN_Russian_Flag_Fix_v1.0.4.exe",
        "size": 7350272
      },
      {
        "name": "SHA256SUMS.txt",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/SHA256SUMS.txt",
        "size": 219
      },
      {
        "name": "sst-nitokin-pcm26-flag-fix-v1.0.4-SOURCE.zip",
        "browser_download_url": "https://github.com/difrednitokin-dotcom/sst-nitokin-pcm26-flag-fix/releases/download/v1.0.4/sst-nitokin-pcm26-flag-fix-v1.0.4-SOURCE.zip",
        "size": 3480992
      }
    ]
  }
};
function readCache() { try {
    return { ...exports.baseline, ...(JSON.parse(localStorage.getItem(CACHE) || 'null')?.data || {}) };
}
catch {
    return exports.baseline;
} }
function formatRelative(date, lang, now = Date.now()) {
    const elapsed = now - Date.parse(date);
    if (!Number.isFinite(elapsed))
        return lang === 'ru' ? 'Дата неизвестна' : 'Date unavailable';
    const m = Math.max(0, Math.floor(elapsed / 60000));
    if (m === 0)
        return lang === 'ru' ? 'только что' : 'just now';
    const [n, unit] = m < 60 ? [m, 'minute'] : m < 1440 ? [Math.floor(m / 60), 'hour'] : m < 10080 ? [Math.floor(m / 1440), 'day'] : m < 43200 ? [Math.floor(m / 10080), 'week'] : m < 525600 ? [Math.floor(m / 43200), 'month'] : [Math.floor(m / 525600), 'year'];
    return new Intl.RelativeTimeFormat(lang, { numeric: 'always', style: 'short' }).format(-Number(n), unit);
}
function releaseLabel(info, lang, now = Date.now()) {
    if (!info?.date)
        return info?.exists ? (lang === 'ru' ? 'Дата не загружена' : 'Date unavailable') : (lang === 'ru' ? 'Релиз готовится' : 'Release pending');
    const prefix = info.kind === 'published' ? (lang === 'ru' ? 'Опубликовано' : 'Published') : info.kind === 'repository' ? (lang === 'ru' ? 'Репозиторий обновлён' : 'Repository updated') : (lang === 'ru' ? 'Обновлено' : 'Updated');
    return `${prefix} ${formatRelative(info.date, lang, now)}`;
}
function releaseMarker(info, now = Date.now()) {
    if (!info?.tag || !info.date) return null;
    const age = now - Date.parse(info.date);
    if (!Number.isFinite(age) || age < 0 || age >= 7 * 86400000) return null;
    return info.kind === 'published' ? 'NEW' : info.kind === 'updated' ? 'UPD' : null;
}
function dateFromRelease(r, hasOlder = false) {
    const published = r.published_at;
    const dates = [r.updated_at, ...(r.assets || []).map((a) => a.updated_at)].filter((d) => typeof d === 'string' && Number.isFinite(Date.parse(d)));
    const latest = dates.sort((a, b) => Date.parse(b) - Date.parse(a))[0];
    return latest && published && Date.parse(latest) > Date.parse(published) + 60000 ? { date: latest, kind: 'updated' } : { date: published || null, kind: published ? (hasOlder ? 'updated' : 'published') : null };
}
async function get(path) { return fetch(`https://api.github.com/repos/${OWNER}/${path}`, { headers: { Accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(9000) }); }
async function refreshReleases() {
    let cached = readCache();
    try {
        const entry = JSON.parse(localStorage.getItem(CACHE) || 'null');
        if (entry && Date.now() - entry.at < TTL)
            return cached;
    }
    catch { }
    const results = await Promise.all(projects_1.PROJECTS.map(async (p) => {
        const slug = exports.REPOS[p.id];
        try {
            const response = await get(`${slug}/releases?per_page=10`);
            if (response.ok) {
                const list = await response.json();
                const history = Array.isArray(list) ? list.filter(x => !x.draft && x.published_at).sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)) : [];
                const r = history[0];
                if (r) {
                    const assets = (r.assets || []).filter((a) => typeof a.browser_download_url === 'string' && a.browser_download_url.startsWith(`https://github.com/${OWNER}/${slug}/releases/download/`)).map((a) => ({ name: a.name, browser_download_url: a.browser_download_url, size: a.size }));
                    return [p.id, { exists: true, tag: r.tag_name, releaseUrl: r.html_url, assets, ...dateFromRelease(r, history.length > 1 || exports.baseline[p.id]?.kind === 'updated') }];
                }
            }
            else if (response.status !== 404) {
                return [p.id, cached[p.id] || exports.emptyRelease];
            }
            const repo = await get(slug);
            if (repo.ok) {
                const data = await repo.json();
                return [p.id, { ...exports.emptyRelease, exists: true, date: data.pushed_at || null, kind: 'repository' }];
            }
            if (repo.status === 404 && !exports.baseline[p.id])
                return [p.id, exports.emptyRelease];
        }
        catch { }
        return [p.id, cached[p.id] || exports.emptyRelease];
    }));
    const data = Object.fromEntries(results);
    try {
        localStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), data }));
    }
    catch { }
    return data;
}
function exeAsset(info) { return info?.assets.find(a => /\.exe$/i.test(a.name)); }
function sourceAsset(info) { return info?.assets.find(a => /\.zip$/i.test(a.name) && /source|build|исход/i.test(a.name)); }

},"icons":function(module,exports,require){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Play = exports.Pause = exports.MessageSquare = exports.Gamepad2 = exports.Download = exports.ChevronLeft = exports.ChevronRight = exports.Check = exports.ArrowUpRight = exports.Terminal = exports.Send = exports.HelpCircle = exports.Globe = exports.Github = exports.ChevronUp = exports.ChevronDown = exports.ShieldAlert = exports.RotateCcw = exports.CheckCircle2 = exports.ArrowRight = exports.ShieldCheck = exports.RefreshCw = exports.FolderOpen = exports.Folder = exports.X = exports.Sun = exports.Moon = exports.Minus = exports.GripVertical = exports.Flag = void 0;
const react_1 = __importDefault(require("react"));
const p = (d) => react_1.default.createElement("path", { d: d });
const paths = {
    Flag: p('M4 22V4m0 1c5-5 10 5 15 0v12c-5 5-10-5-15 0'),
    GripVertical: react_1.default.createElement(react_1.default.Fragment, null, [9, 15].flatMap(x => [5, 12, 19].map(y => react_1.default.createElement("circle", { key: x + ',' + y, cx: x, cy: y, r: "1" })))),
    Minus: p('M5 12h14'), X: p('m18 6-12 12M6 6l12 12'), Moon: p('M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.826-.004.803.401'),
    Sun: react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("circle", { cx: "12", cy: "12", r: "4" }),
        p('M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42')),
    Folder: p('M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4l2 2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2Z'), FolderOpen: p('M6 20h13a2 2 0 0 0 1.9-1.4l2-6.1A2 2 0 0 0 21 10H7a2 2 0 0 0-1.9 1.4L3 18m0 0V6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v2M3 18a2 2 0 0 0 2 2h1'),
    RefreshCw: p('M20 7v5h-5M4 17v-5h5m-4.1-3a8 8 0 0 1 13.2-3L20 12M4 12l1.9 6A8 8 0 0 0 19.1 15'), ShieldCheck: p('M12 22S3 18 3 10V5l9-3 9 3v5c0 8-9 12-9 12Zm-3-10 2 2 4-4'),
    ArrowRight: p('M5 12h14m-7-7 7 7-7 7'), CheckCircle2: react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
        p('m9 12 2 2 4-4')), RotateCcw: p('M3 12a9 9 0 1 1 9 9M3 12V4m0 8h8'), ShieldAlert: p('M12 22S3 18 3 10V5l9-3 9 3v5c0 8-9 12-9 12ZM12 8v4m0 4h.01'),
    ChevronDown: p('m6 9 6 6 6-6'), ChevronUp: p('m6 15 6-6 6 6'), Github: p('M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.5 3.3 5.5 3.6 5.5 3.6a4.4 4.4 0 0 0-.1 3.3A4.7 4.7 0 0 0 4.1 10.2c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V22'), Globe: react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
        react_1.default.createElement("ellipse", { cx: "12", cy: "12", rx: "4", ry: "10" }),
        p('M2 12h20')), HelpCircle: react_1.default.createElement(react_1.default.Fragment, null,
        react_1.default.createElement("circle", { cx: "12", cy: "12", r: "10" }),
        p('M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h.01')), Send: p('m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13'), Terminal: p('m4 6 6 6-6 6m8 0h8')
};
const icon = (name) => (props) => react_1.default.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, paths[name]);
exports.Flag = icon('Flag'), exports.GripVertical = icon('GripVertical'), exports.Minus = icon('Minus'), exports.Moon = icon('Moon'), exports.Sun = icon('Sun'), exports.X = icon('X'), exports.Folder = icon('Folder'), exports.FolderOpen = icon('FolderOpen'), exports.RefreshCw = icon('RefreshCw'), exports.ShieldCheck = icon('ShieldCheck'), exports.ArrowRight = icon('ArrowRight'), exports.CheckCircle2 = icon('CheckCircle2'), exports.RotateCcw = icon('RotateCcw'), exports.ShieldAlert = icon('ShieldAlert'), exports.ChevronDown = icon('ChevronDown'), exports.ChevronUp = icon('ChevronUp'), exports.Github = icon('Github'), exports.Globe = icon('Globe'), exports.HelpCircle = icon('HelpCircle'), exports.Send = icon('Send'), exports.Terminal = icon('Terminal');
paths.ArrowUpRight = p('M7 17 17 7M7 7h10v10');
paths.Check = p('m20 6-11 11-5-5');
paths.ChevronRight = p('m9 18 6-6-6-6');
paths.ChevronLeft = p('m15 18-6-6 6-6');
paths.Download = p('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-3 5 5 5-5m-5 5V3');
paths.Gamepad2 = react_1.default.createElement(react_1.default.Fragment, null,
    p('M6 12h4m-2-2v4m7-1h.01m3-2h.01'),
    p('M6.5 6h11a4 4 0 0 1 4 3l1 7a2.5 2.5 0 0 1-4 2.4L15 15H9l-3.5 3.4a2.5 2.5 0 0 1-4-2.4l1-7a4 4 0 0 1 4-3Z'));
paths.MessageSquare = p('M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z');
paths.Pause = p('M9 5H6v14h3Zm9 0h-3v14h3Z');
paths.Play = p('m8 5 12 7-12 7Z');
exports.ArrowUpRight = icon('ArrowUpRight'), exports.Check = icon('Check'), exports.ChevronRight = icon('ChevronRight'), exports.ChevronLeft = icon('ChevronLeft'), exports.Download = icon('Download'), exports.Gamepad2 = icon('Gamepad2'), exports.MessageSquare = icon('MessageSquare'), exports.Pause = icon('Pause'), exports.Play = icon('Play');

}};const c={};function load(id){if(id==='react')return window.React;if(id==='react-dom')return window.ReactDOM;if(id==='lucide-react')id='icons';if(c[id])return c[id].exports;if(!m[id])throw Error('Missing module '+id);const a=c[id]={exports:{}};m[id](a,a.exports,function(name){if(name[0]!=='.')return load(name);const p=id.split('/');p.pop();for(const n of name.split('/')){if(n==='..')p.pop();else if(n!=='.')p.push(n);}return load(p.join('/').replace(/\.tsx?$/,''))});return a.exports}load('main');})();