import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type FormEvent,
    type RefObject,
} from "react"
import GlassFolder, { type FolderFile } from "../../components/ui/glass-folder-cards"

type DecisionStatus = "active" | "inactive"
type DecisionFilter = "all" | DecisionStatus

type Decision = {
    id: string
    title: string
    rationale: string
    decidedAt: string
    status: DecisionStatus
}

type DecisionInput = Omit<Decision, "id">

const MAX_TITLE_LENGTH = 140
const MAX_RATIONALE_LENGTH = 2000
const MAX_SEARCH_LENGTH = 200

const dateFormatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
})

const monthFormatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
})

function formatDecisionDate(date: string) {
    return dateFormatter.format(new Date(`${date}T00:00:00Z`))
}

function isValidDecisionDate(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

    const date = new Date(`${value}T00:00:00.000Z`)
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function isDecisionStatus(value: string): value is DecisionStatus {
    return value === "active" || value === "inactive"
}

function formatRecordCount(count: number) {
    return `${count} ${count === 1 ? "record" : "records"}`
}

function DecisionEditor({
    decision,
    onSave,
    onCancel,
}: {
    decision: Decision | null
    onSave: (input: DecisionInput) => void
    onCancel: () => void
}) {
    const [title, setTitle] = useState(decision?.title ?? "")
    const [rationale, setRationale] = useState(decision?.rationale ?? "")
    const [decidedAt, setDecidedAt] = useState(decision?.decidedAt ?? "")
    const [status, setStatus] = useState<DecisionStatus | "">(decision?.status ?? "")
    const [formError, setFormError] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const cleanTitle = title.normalize("NFC").trim()
        const cleanRationale = rationale.normalize("NFC").trim()
        if (!cleanTitle || !cleanRationale) {
            setFormError("Enter what was decided and why.")
            return
        }
        if (
            cleanTitle.length > MAX_TITLE_LENGTH ||
            cleanRationale.length > MAX_RATIONALE_LENGTH
        ) {
            setFormError("Keep the decision under 140 characters and the reason under 2,000.")
            return
        }
        if (!isValidDecisionDate(decidedAt)) {
            setFormError("Enter a valid decision date.")
            return
        }
        if (!isDecisionStatus(status)) {
            setFormError("Choose a valid status.")
            return
        }

        setFormError("")
        onSave({ title: cleanTitle, rationale: cleanRationale, decidedAt, status })
    }

    return (
        <form className="decision-editor" onSubmit={handleSubmit}>
            <div className="decision-editor-heading">
                <div>
                    <h2>{decision ? "Edit decision" : "New decision"}</h2>
                </div>
                {decision && (
                    <button className="decision-quiet-button" type="button" onClick={onCancel}>
                        Cancel edit
                    </button>
                )}
            </div>

            <div className="decision-form-grid">
                <label className="decision-field decision-field-title" htmlFor="decision-title">
                    <span>What was decided?</span>
                    <input
                        id="decision-title"
                        required
                        maxLength={MAX_TITLE_LENGTH}
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        placeholder="Write the decision in one sentence"
                    />
                </label>

                <label className="decision-field decision-field-rationale" htmlFor="decision-rationale">
                    <span>Why was it decided?</span>
                    <textarea
                        id="decision-rationale"
                        required
                        maxLength={MAX_RATIONALE_LENGTH}
                        rows={5}
                        value={rationale}
                        onChange={(event) => setRationale(event.target.value)}
                        placeholder="What led to this choice?"
                    />
                </label>

                <label className="decision-field decision-field-date" htmlFor="decision-date">
                    <span>When did it happen?</span>
                    <input
                        id="decision-date"
                        required
                        type="date"
                        value={decidedAt}
                        onChange={(event) => setDecidedAt(event.target.value)}
                    />
                </label>

                <label className="decision-field decision-field-status" htmlFor="decision-status">
                    <span>Does it still stand?</span>
                    <select
                        id="decision-status"
                        required
                        value={status}
                        onChange={(event) => {
                            const value = event.currentTarget.value
                            setStatus(isDecisionStatus(value) ? value : "")
                        }}
                    >
                        <option value="" disabled>
                            Choose a status
                        </option>
                        <option value="active">Yes, still active</option>
                        <option value="inactive">No, no longer active</option>
                    </select>
                </label>
            </div>

            <div className="decision-editor-actions">
                {formError && (
                    <p className="decision-form-error" role="alert">
                        {formError}
                    </p>
                )}
                <button className="decision-primary-button" type="submit">
                    {decision ? "Save changes" : "Save decision"}
                </button>
            </div>
        </form>
    )
}

function DecisionPaper({
    decision,
    onEdit,
    onClose,
}: {
    decision: Decision
    onEdit: () => void
    onClose: () => void
}) {
    return (
        <article
            className="decision-paper"
            aria-labelledby="decision-paper-title"
            aria-live="polite"
        >
            <header className="decision-paper-header">
                <p>Decision record</p>
                <div className="decision-paper-actions">
                    <button className="decision-paper-edit" type="button" onClick={onEdit}>
                        Edit
                    </button>
                    <button
                        className="decision-paper-edit decision-paper-close"
                        type="button"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </header>
            <h3 id="decision-paper-title">{decision.title}</h3>
            <div className="decision-paper-reason">
                <p>Why</p>
                <div>{decision.rationale}</div>
            </div>
            <footer className="decision-paper-footer">
                <div>
                    <span>Decided</span>
                    <time dateTime={decision.decidedAt}>
                        {formatDecisionDate(decision.decidedAt)}
                    </time>
                </div>
                <div>
                    <span>Status</span>
                    <span className={`decision-paper-status decision-paper-status-${decision.status}`}>
                        <i aria-hidden="true" />
                        {decision.status === "active" ? "Still active" : "No longer active"}
                    </span>
                </div>
            </footer>
        </article>
    )
}

function getMonthlyActivity(decisions: Decision[]) {
    if (decisions.length === 0) return []

    const latestDecisionDate = decisions.reduce(
        (latest, decision) => (decision.decidedAt > latest ? decision.decidedAt : latest),
        decisions[0].decidedAt,
    )
    const [year, month] = latestDecisionDate.split("-").map(Number)
    const monthlyCounts = new Map<string, number>()

    for (const decision of decisions) {
        const monthKey = decision.decidedAt.slice(0, 7)
        monthlyCounts.set(monthKey, (monthlyCounts.get(monthKey) ?? 0) + 1)
    }

    return Array.from({ length: 6 }, (_, index) => {
        const date = new Date(Date.UTC(year, month - 1 + index - 5, 1))
        const monthKey = date.toISOString().slice(0, 7)
        return {
            label: monthFormatter.format(date),
            count: monthlyCounts.get(monthKey) ?? 0,
        }
    })
}

function DecisionAnalytics({
    decisions,
    activeCount,
    inactiveCount,
    isVisible,
}: {
    decisions: Decision[]
    activeCount: number
    inactiveCount: number
    isVisible: boolean
}) {
    const monthlyActivity = useMemo(() => getMonthlyActivity(decisions), [decisions])
    const total = decisions.length
    const activeShare = total ? Math.round((activeCount / total) * 100) : 0
    const highestMonthCount = Math.max(1, ...monthlyActivity.map((month) => month.count))

    return (
        <section
            className="decision-analytics-view"
            id="decision-analytics-view"
            hidden={!isVisible}
            aria-labelledby="decision-analytics-title"
        >
            <header className="decision-analytics-heading">
                <div>
                    <h1 id="decision-analytics-title">Analytics</h1>
                    <p>A current view of the decisions your team has recorded.</p>
                </div>
                <span>{formatRecordCount(total)}</span>
            </header>

            <div className="decision-analytics-panels">
                <section className="decision-analytics-summary" aria-labelledby="decision-status-summary">
                    <h3 id="decision-status-summary">Status overview</h3>
                    <div className="decision-analytics-total">
                        <strong>{total}</strong>
                        <span>Total decisions</span>
                    </div>
                    <div
                        className="decision-analytics-status-bar"
                        role="img"
                        aria-label={`${activeCount} still active, ${inactiveCount} no longer active`}
                    >
                        <span
                            className="decision-analytics-status-active"
                            style={{ width: `${activeShare}%` }}
                        />
                        <span
                            className="decision-analytics-status-inactive"
                            style={{ width: `${total ? 100 - activeShare : 0}%` }}
                        />
                    </div>
                    <dl className="decision-analytics-status-list">
                        <div>
                            <dt><span className="decision-analytics-status-key is-active" />Still active</dt>
                            <dd>{activeCount}</dd>
                        </div>
                        <div>
                            <dt><span className="decision-analytics-status-key is-inactive" />No longer active</dt>
                            <dd>{inactiveCount}</dd>
                        </div>
                    </dl>
                </section>

                <section className="decision-analytics-activity" aria-labelledby="decision-activity-title">
                    <div className="decision-analytics-panel-heading">
                        <div>
                            <h3 id="decision-activity-title">Decision activity</h3>
                            <p>Grouped by decision date</p>
                        </div>
                    </div>
                    {monthlyActivity.length ? (
                        <ol className="decision-month-chart" aria-label="Decisions by month">
                            {monthlyActivity.map((month) => {
                                const height = month.count
                                    ? Math.max(5, (month.count / highestMonthCount) * 100)
                                    : 0
                                return (
                                    <li key={month.label}>
                                        <span className="decision-month-count">{month.count}</span>
                                        <span className="decision-month-bar-track" aria-hidden="true">
                                            <span
                                                className="decision-month-bar-fill"
                                                style={{ height: `${height}%` }}
                                            />
                                        </span>
                                        <span className="decision-month-label">{month.label}</span>
                                    </li>
                                )
                            })}
                        </ol>
                    ) : (
                        <div className="decision-analytics-empty">
                            <p>Add a decision to see activity over time.</p>
                        </div>
                    )}
                </section>
            </div>
        </section>
    )
}

function DecisionHome({
    activeCount,
    inactiveCount,
    isVisible,
    titleRef,
}: {
    activeCount: number
    inactiveCount: number
    isVisible: boolean
    titleRef: RefObject<HTMLHeadingElement | null>
}) {
    const total = activeCount + inactiveCount
    const activeShare = total ? Math.round((activeCount / total) * 100) : 0

    return (
        <section
            className="decision-home-view"
            id="decision-home-view"
            hidden={!isVisible}
            aria-labelledby="decision-home-title"
        >
            <header className="decision-home-heading">
                <h1 id="decision-home-title" ref={titleRef} tabIndex={-1}>
                    Home
                </h1>
            </header>

            <section className="decision-home-overview" aria-labelledby="decision-home-overview-title">
                <div className="decision-home-total">
                    <h3 id="decision-home-overview-title">Decision overview</h3>
                    <strong>{total}</strong>
                    <span>{formatRecordCount(total)} recorded</span>
                </div>
                <div className="decision-home-status">
                    <div
                        className="decision-analytics-status-bar"
                        role="img"
                        aria-label={`${activeCount} still active, ${inactiveCount} no longer active`}
                    >
                        <span
                            className="decision-analytics-status-active"
                            style={{ width: `${activeShare}%` }}
                        />
                        <span
                            className="decision-analytics-status-inactive"
                            style={{ width: `${total ? 100 - activeShare : 0}%` }}
                        />
                    </div>
                    <dl className="decision-analytics-status-list">
                        <div>
                            <dt>
                                Still active
                            </dt>
                            <dd>{activeCount}</dd>
                        </div>
                        <div>
                            <dt>
                                No longer active
                            </dt>
                            <dd>{inactiveCount}</dd>
                        </div>
                    </dl>
                </div>
            </section>
        </section>
    )
}

export function DecisionWorkspace({
    isVisible,
    onExit,
}: {
    isVisible: boolean
    onExit: () => void
}) {
    const titleRef = useRef<HTMLHeadingElement>(null)
    const paperRef = useRef<HTMLDialogElement>(null)
    const [decisions, setDecisions] = useState<Decision[]>([])
    const [query, setQuery] = useState("")
    const [filter, setFilter] = useState<DecisionFilter>("all")
    const [editingId, setEditingId] = useState<string | null>(null)
    const [selectedDecisionId, setSelectedDecisionId] = useState<string | null>(null)
    const [openFolder, setOpenFolder] = useState<DecisionStatus | null>(null)
    const [activeView, setActiveView] = useState<"home" | "decisions" | "analytics">("home")
    const [sidebarExpanded, setSidebarExpanded] = useState(true)
    const [formRevision, setFormRevision] = useState(0)
    const [announcement, setAnnouncement] = useState("")

    const chronologicallyOrdered = useMemo(
        () => decisions.slice().sort((a, b) => a.decidedAt.localeCompare(b.decidedAt)),
        [decisions],
    )
    const activeDecisions = useMemo(
        () => chronologicallyOrdered.filter((decision) => decision.status === "active"),
        [chronologicallyOrdered],
    )
    const inactiveDecisions = useMemo(
        () => chronologicallyOrdered.filter((decision) => decision.status === "inactive"),
        [chronologicallyOrdered],
    )
    const activeFiles = useMemo(
        () =>
            activeDecisions.map(
                (decision): FolderFile => ({
                    name: decision.title,
                    meta: formatDecisionDate(decision.decidedAt),
                }),
            ),
        [activeDecisions],
    )
    const inactiveFiles = useMemo(
        () =>
            inactiveDecisions.map(
                (decision): FolderFile => ({
                    name: decision.title,
                    meta: formatDecisionDate(decision.decidedAt),
                }),
            ),
        [inactiveDecisions],
    )
    const editingDecision = decisions.find((decision) => decision.id === editingId) ?? null
    const selectedDecision =
        decisions.find((decision) => decision.id === selectedDecisionId) ?? null
    const activeCount = activeDecisions.length
    const inactiveCount = inactiveDecisions.length
    const visibleDecisions = useMemo(() => {
        const normalizedQuery = query.trim().toLocaleLowerCase()

        return decisions
            .filter((decision) => filter === "all" || decision.status === filter)
            .filter(
                (decision) =>
                    !normalizedQuery ||
                    decision.title.toLocaleLowerCase().includes(normalizedQuery) ||
                    decision.rationale.toLocaleLowerCase().includes(normalizedQuery),
            )
            .sort((a, b) => b.decidedAt.localeCompare(a.decidedAt))
    }, [decisions, filter, query])
    const emptyStateTitle = query
        ? "No matching decisions"
        : filter === "all"
          ? "No decisions yet"
          : `No ${filter} decisions yet`

    useEffect(() => {
        if (isVisible) titleRef.current?.focus()
    }, [isVisible])

    useEffect(() => {
        const dialog = paperRef.current
        if (selectedDecision && dialog && !dialog.open) {
            dialog.showModal()
            dialog.querySelector<HTMLButtonElement>(".decision-paper-close")?.focus()
        }
    }, [selectedDecision])

    function openEditDecision(decision: Decision) {
        setEditingId(decision.id)
        setSelectedDecisionId(null)
        setActiveView("home")
        setAnnouncement("")
        window.requestAnimationFrame(() => {
            document.getElementById("decision-title")?.focus()
        })
    }

    function cancelEdit() {
        setEditingId(null)
        setFormRevision((revision) => revision + 1)
        setAnnouncement("Edit canceled. No changes were saved.")
    }

    function saveDecision(input: DecisionInput) {
        if (editingId) {
            setDecisions((current) =>
                current.map((decision) =>
                    decision.id === editingId ? { ...decision, ...input } : decision,
                ),
            )
            setAnnouncement("Decision updated.")
        } else {
            setDecisions((current) => [
                { id: crypto.randomUUID(), ...input },
                ...current,
            ])
            setAnnouncement("Decision saved.")
        }
        setEditingId(null)
        setFormRevision((revision) => revision + 1)
    }

    function revealDecision(decision: Decision) {
        if (editingId) {
            setEditingId(null)
            setFormRevision((revision) => revision + 1)
        }
        setSelectedDecisionId(decision.id)
    }

    function showDecisions() {
        setFilter("all")
        setQuery("")
        setActiveView("decisions")
    }

    function toggleStatus(decision: Decision) {
        const nextStatus = decision.status === "active" ? "inactive" : "active"
        setDecisions((current) =>
            current.map((item) =>
                item.id === decision.id ? { ...item, status: nextStatus } : item,
            ),
        )
        setAnnouncement(
            nextStatus === "active" ? "Decision marked active." : "Decision marked inactive.",
        )
    }

    function revealFolderDecision(decisionsInFolder: Decision[], index: number) {
        const decision = decisionsInFolder[index]
        if (decision) revealDecision(decision)
    }

    function handleFolderOpenChange(folder: DecisionStatus, open: boolean) {
        if (open) {
            setOpenFolder(folder)
            setSelectedDecisionId(null)
            return
        }

        setOpenFolder((current) => (current === folder ? null : current))
    }

    return (
        <main className="decision-workspace">
            <div className="decision-workspace-shell">
                <header className="decision-app-topbar">
                    <div className="decision-app-topbar-actions">
                        <span className="decision-demo-label">Interactive demo</span>
                        <button className="decision-quiet-button" type="button" onClick={onExit}>
                            Back to site
                        </button>
                    </div>
                </header>

                <div
                    className={`decision-workspace-body${sidebarExpanded ? "" : " is-sidebar-collapsed"}`}
                >
                    <aside className="decision-sidebar" aria-label="Workspace navigation">
                        <div className="decision-sidebar-top">
                            <button
                                className="decision-sidebar-brand"
                                type="button"
                                aria-label="Decision Log home"
                                onClick={() => setActiveView("home")}
                            >
                                <span>Decision Log</span>
                            </button>
                            <button
                                className="decision-sidebar-toggle"
                                type="button"
                                aria-label={sidebarExpanded ? "Collapse sidebar" : "Expand sidebar"}
                                aria-expanded={sidebarExpanded}
                                onClick={() => setSidebarExpanded((expanded) => !expanded)}
                            >
                                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="M7 4.5v11M12.5 6.5 9 10l3.5 3.5" />
                                </svg>
                            </button>
                        </div>
                        <p className="decision-sidebar-label">Workspace</p>
                        <nav className="decision-sidebar-nav">
                            <button
                                className="decision-nav-item"
                                type="button"
                                aria-label="Home"
                                aria-current={activeView === "home" ? "page" : undefined}
                                onClick={() => setActiveView("home")}
                            >
                                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="m3.5 9 6.5-5 6.5 5v6.5a1 1 0 0 1-1 1h-3.7v-4.1H8.2v4.1H4.5a1 1 0 0 1-1-1V9Z" />
                                </svg>
                                <span>Home</span>
                            </button>
                            <button
                                className="decision-nav-item"
                                type="button"
                                aria-label="My decisions"
                                aria-current={activeView === "decisions" ? "page" : undefined}
                                onClick={showDecisions}
                            >
                                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="M7 5h9M7 10h9M7 15h9" />
                                    <circle cx="3.5" cy="5" r=".75" />
                                    <circle cx="3.5" cy="10" r=".75" />
                                    <circle cx="3.5" cy="15" r=".75" />
                                </svg>
                                <span>My decisions</span>
                            </button>
                            <button
                                className="decision-nav-item"
                                type="button"
                                aria-label="Analytics"
                                aria-current={activeView === "analytics" ? "page" : undefined}
                                onClick={() => setActiveView("analytics")}
                            >
                                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                    <path d="M3 16.5h14M5.5 14V9.5M10 14V4.5M14.5 14v-7" />
                                </svg>
                                <span>Analytics</span>
                            </button>
                        </nav>
                        <div className="decision-sidebar-footer">
                            <div className="decision-sidebar-note">
                                <div>
                                    <strong>Demo workspace</strong>
                                    <p>Your entries are cleared when you refresh.</p>
                                </div>
                            </div>
                            <div
                                className="decision-sidebar-user"
                                aria-label="Guest user, local session"
                                title="Guest user - local session"
                            >
                                <span className="decision-sidebar-avatar" aria-hidden="true">
                                    G
                                </span>
                                <span className="decision-sidebar-user-copy">
                                    <strong>Guest user</strong>
                                    <span>Local session</span>
                                </span>
                            </div>
                        </div>
                    </aside>

                    <div className="decision-main-content">
                        <DecisionHome
                            activeCount={activeCount}
                            inactiveCount={inactiveCount}
                            isVisible={activeView === "home"}
                            titleRef={titleRef}
                        />
                        <div
                            className="decision-home-content"
                            id="decision-home-content"
                            hidden={activeView !== "home"}
                        >
                            <DecisionEditor
                                key={`${editingId ?? "new"}-${formRevision}`}
                                decision={editingDecision}
                                onSave={saveDecision}
                                onCancel={cancelEdit}
                            />
                            <div className="decision-workspace-library">
                                <section
                                    className="decision-folders"
                                    aria-labelledby="decision-folders-title"
                                >
                                    <div className="decision-folders-heading">
                                        <h2 id="decision-folders-title">Status folders</h2>
                                        <p>Open a folder, then choose a decision.</p>
                                    </div>

                                    <div className="decision-folder-grid">
                                        <GlassFolder
                                            className="decision-folder-active"
                                            label="Still active"
                                            meta={
                                                activeDecisions.length
                                                    ? formatRecordCount(activeCount)
                                                    : "No records yet"
                                            }
                                            tone="light"
                                            art="none"
                                            action="none"
                                            files={activeFiles}
                                            width={210}
                                            open={openFolder === "active"}
                                            onOpenChange={(open) =>
                                                handleFolderOpenChange("active", open)
                                            }
                                            appearDelay={0}
                                            onFileSelect={(_file, index) =>
                                                revealFolderDecision(activeDecisions, index)
                                            }
                                        />
                                        <GlassFolder
                                            className="decision-folder-inactive"
                                            label="No longer active"
                                            meta={
                                                inactiveDecisions.length
                                                    ? formatRecordCount(inactiveCount)
                                                    : "No records yet"
                                            }
                                            tone="light"
                                            art="none"
                                            action="none"
                                            files={inactiveFiles}
                                            width={210}
                                            open={openFolder === "inactive"}
                                            onOpenChange={(open) =>
                                                handleFolderOpenChange("inactive", open)
                                            }
                                            appearDelay={100}
                                            onFileSelect={(_file, index) =>
                                                revealFolderDecision(inactiveDecisions, index)
                                            }
                                        />
                                    </div>
                                </section>

                                {!selectedDecision && decisions.length > 0 ? (
                                    <p className="decision-selection-hint">
                                        Choose a decision to read its full record.
                                    </p>
                                ) : null}
                            </div>
                        </div>
                        <section
                            className="decision-list-view"
                            id="decision-list-view"
                            hidden={activeView !== "decisions"}
                            aria-labelledby="decision-list-title"
                        >
                            <header className="decision-records-heading">
                                <h1 id="decision-list-title">My decisions</h1>
                                <label className="decision-search">
                                    <span className="decision-sr-only">Search decisions</span>
                                    <input
                                        type="search"
                                        maxLength={MAX_SEARCH_LENGTH}
                                        value={query}
                                        onChange={(event) =>
                                            setQuery(
                                                event.target.value.slice(0, MAX_SEARCH_LENGTH),
                                            )
                                        }
                                        placeholder="Search decisions"
                                    />
                                </label>
                            </header>

                            <div
                                className="decision-filters"
                                role="group"
                                aria-label="Filter decisions"
                            >
                                {(["all", "active", "inactive"] as const).map((value) => (
                                    <button
                                        key={value}
                                        className="decision-filter"
                                        type="button"
                                        aria-pressed={filter === value}
                                        onClick={() => setFilter(value)}
                                    >
                                        {value === "all"
                                            ? "All decisions"
                                            : value === "active"
                                              ? "Still active"
                                              : "No longer active"}
                                    </button>
                                ))}
                            </div>

                            <p className="decision-results-count">
                                {visibleDecisions.length === decisions.length
                                    ? formatRecordCount(decisions.length)
                                    : `${visibleDecisions.length} of ${formatRecordCount(decisions.length)}`}
                            </p>

                            <div className="decision-record-list" aria-live="polite">
                                {visibleDecisions.length ? (
                                    visibleDecisions.map((decision) => (
                                        <article className="decision-record" key={decision.id}>
                                            <div className="decision-record-date">
                                                <span className="decision-eyebrow">Decided</span>
                                                <time dateTime={decision.decidedAt}>
                                                    {formatDecisionDate(decision.decidedAt)}
                                                </time>
                                            </div>
                                            <div className="decision-record-content">
                                                <div className="decision-record-title-row">
                                                    <h2>
                                                        <button
                                                            className="decision-record-select"
                                                            type="button"
                                                            onClick={() => revealDecision(decision)}
                                                        >
                                                            {decision.title}
                                                        </button>
                                                    </h2>
                                                    <span
                                                        className={`decision-status decision-status-${decision.status}`}
                                                    >
                                                        <span aria-hidden="true" />
                                                        {decision.status === "active"
                                                            ? "Still active"
                                                            : "No longer active"}
                                                    </span>
                                                </div>
                                                <p>{decision.rationale}</p>
                                            </div>
                                            <div className="decision-record-actions">
                                                <button
                                                    className="decision-row-action"
                                                    type="button"
                                                    onClick={() => openEditDecision(decision)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="decision-row-action"
                                                    type="button"
                                                    onClick={() => toggleStatus(decision)}
                                                >
                                                    {decision.status === "active"
                                                        ? "Mark inactive"
                                                        : "Reactivate"}
                                                </button>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <div className="decision-empty-state">
                                        <h2>{emptyStateTitle}</h2>
                                        <p>
                                            {query
                                                ? "Try another search or clear the search field."
                                                : filter === "all"
                                                  ? "Save a decision from Home to see it here."
                                                  : "Records with this status will appear here."}
                                        </p>
                                        {query ? (
                                            <button
                                                className="decision-quiet-button"
                                                type="button"
                                                onClick={() => setQuery("")}
                                            >
                                                Clear search
                                            </button>
                                        ) : filter === "all" ? (
                                            <button
                                                className="decision-quiet-button"
                                                type="button"
                                                onClick={() => setActiveView("home")}
                                            >
                                                Add a decision
                                            </button>
                                        ) : null}
                                    </div>
                                )}
                            </div>
                        </section>
                        <DecisionAnalytics
                            decisions={decisions}
                            activeCount={activeCount}
                            inactiveCount={inactiveCount}
                            isVisible={activeView === "analytics"}
                        />
                        {selectedDecision ? (
                            <dialog
                                className="decision-paper-dialog"
                                ref={paperRef}
                                aria-labelledby="decision-paper-title"
                                onClose={() => setSelectedDecisionId(null)}
                                onClick={(event) => {
                                    if (event.target === event.currentTarget) {
                                        setSelectedDecisionId(null)
                                    }
                                }}
                            >
                                <DecisionPaper
                                    key={selectedDecision.id}
                                    decision={selectedDecision}
                                    onEdit={() => openEditDecision(selectedDecision)}
                                    onClose={() => setSelectedDecisionId(null)}
                                />
                            </dialog>
                        ) : null}
                    </div>
                </div>

                <p className="decision-announcement" role="status" aria-live="polite">
                    {announcement}
                </p>
            </div>
        </main>
    )
}
