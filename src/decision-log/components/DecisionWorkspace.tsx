import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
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
}: {
    decision: Decision
    onEdit: () => void
}) {
    return (
        <article
            className="decision-paper"
            aria-labelledby="decision-paper-title"
            aria-live="polite"
        >
            <header className="decision-paper-header">
                <p>Decision record</p>
                <button className="decision-paper-edit" type="button" onClick={onEdit}>
                    Edit
                </button>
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

export function DecisionWorkspace({
    isVisible,
    onExit,
}: {
    isVisible: boolean
    onExit: () => void
}) {
    const titleRef = useRef<HTMLHeadingElement>(null)
    const paperRef = useRef<HTMLDivElement>(null)
    const [decisions, setDecisions] = useState<Decision[]>([])
    const [query, setQuery] = useState("")
    const [filter, setFilter] = useState<DecisionFilter>("all")
    const [editingId, setEditingId] = useState<string | null>(null)
    const [selectedDecisionId, setSelectedDecisionId] = useState<string | null>(null)
    const [openFolder, setOpenFolder] = useState<DecisionStatus | null>(null)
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

    useEffect(() => {
        if (isVisible) titleRef.current?.focus()
    }, [isVisible])

    function openEditDecision(decision: Decision) {
        setEditingId(decision.id)
        setSelectedDecisionId(decision.id)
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

    function revealDecision(decision: Decision) {
        if (editingId) {
            setEditingId(null)
            setFormRevision((revision) => revision + 1)
        }
        setSelectedDecisionId(decision.id)
        window.requestAnimationFrame(() => {
            paperRef.current?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                block: "nearest",
            })
        })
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

    const emptyStateTitle = query
        ? "No matching decisions"
        : filter === "all"
          ? "No decisions yet"
          : `No ${filter} decisions yet`

    return (
        <main className="decision-workspace">
            <div className="decision-workspace-shell">
                <header className="decision-app-topbar">
                    <a className="decision-app-wordmark" href="#workspace" aria-label="Decision Log workspace">
                        <span className="decision-app-mark" aria-hidden="true" />
                        Decision Log
                    </a>
                    <div className="decision-app-topbar-actions">
                        <span className="decision-demo-label">Interactive demo</span>
                        <button className="decision-quiet-button" type="button" onClick={onExit}>
                            Back to site
                        </button>
                    </div>
                </header>

                <section className="decision-workspace-intro" aria-labelledby="decision-workspace-title">
                    <div>
                        <h1 id="decision-workspace-title" ref={titleRef} tabIndex={-1}>
                            Keep the reason.
                        </h1>
                        <p className="decision-workspace-description">
                            Record what changed, why you chose it, and whether the decision still stands.
                        </p>
                    </div>
                    <aside className="decision-demo-notice">
                        Your entries are cleared when you refresh.
                    </aside>
                </section>

                <div className="decision-workspace-grid">
                    <DecisionEditor
                        key={`${editingId ?? "new"}-${formRevision}`}
                        decision={editingDecision}
                        onSave={saveDecision}
                        onCancel={cancelEdit}
                    />

                    <div className="decision-workspace-library">
                        <section className="decision-folders" aria-labelledby="decision-folders-title">
                            <div className="decision-folders-heading">
                                <h2 id="decision-folders-title">Status folders</h2>
                                <p>Open a folder, then choose a decision.</p>
                            </div>

                            <div className="decision-folder-grid">
                                <GlassFolder
                                    className="decision-folder-active"
                                    label="Still active"
                                    meta={activeDecisions.length ? formatRecordCount(activeCount) : "No records yet"}
                                    tone="light"
                                    art="none"
                                    action="none"
                                    files={activeFiles}
                                    width={280}
                                    open={openFolder === "active"}
                                    onOpenChange={(open) => handleFolderOpenChange("active", open)}
                                    appearDelay={0}
                                    onFileSelect={(_file, index) =>
                                        revealFolderDecision(activeDecisions, index)
                                    }
                                />
                                <GlassFolder
                                    className="decision-folder-inactive"
                                    label="No longer active"
                                    meta={inactiveDecisions.length ? formatRecordCount(inactiveCount) : "No records yet"}
                                    tone="light"
                                    art="none"
                                    action="none"
                                    files={inactiveFiles}
                                    width={280}
                                    open={openFolder === "inactive"}
                                    onOpenChange={(open) => handleFolderOpenChange("inactive", open)}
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

                    {selectedDecision ? (
                        <section
                            className="decision-paper-position"
                            aria-label="Selected decision"
                            ref={paperRef}
                        >
                            <DecisionPaper
                                key={selectedDecision.id}
                                decision={selectedDecision}
                                onEdit={() => openEditDecision(selectedDecision)}
                            />
                        </section>
                    ) : null}

                    <section className="decision-records" aria-labelledby="decision-records-title">
                            <div className="decision-records-heading">
                                <div>
                                    <h2 id="decision-records-title">Your decisions</h2>
                                </div>
                                <label className="decision-search">
                                    <span className="decision-sr-only">Search decisions</span>
                                    <input
                                        type="search"
                                        maxLength={MAX_SEARCH_LENGTH}
                                        value={query}
                                        onChange={(event) =>
                                            setQuery(event.target.value.slice(0, MAX_SEARCH_LENGTH))
                                        }
                                        placeholder="Search decisions"
                                    />
                                </label>
                            </div>

                            <div className="decision-filters" role="group" aria-label="Filter decisions">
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
                                    <article
                                        className={`decision-record${decision.id === selectedDecisionId ? " is-selected" : ""}`}
                                        key={decision.id}
                                    >
                                            <div className="decision-record-date">
                                                <span className="decision-eyebrow">Decided</span>
                                                <time dateTime={decision.decidedAt}>
                                                    {formatDecisionDate(decision.decidedAt)}
                                                </time>
                                            </div>
                                            <div className="decision-record-content">
                                                <div className="decision-record-title-row">
                                                    <h3>
                                                        <button
                                                            className="decision-record-select"
                                                            type="button"
                                                            onClick={() => revealDecision(decision)}
                                                        >
                                                            {decision.title}
                                                        </button>
                                                    </h3>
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
                                        <h3>{emptyStateTitle}</h3>
                                        <p>
                                            {query
                                                ? "Try another search or clear the search field."
                                                : filter === "all"
                                                      ? "The decisions you save will appear here."
                                                  : "Records with this status will appear here."}
                                        </p>
                                        {query && (
                                            <button
                                                className="decision-quiet-button"
                                                type="button"
                                                onClick={() => setQuery("")}
                                            >
                                                Clear search
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                    </section>
                </div>

                <p className="decision-announcement" role="status" aria-live="polite">
                    {announcement}
                </p>
            </div>
        </main>
    )
}
