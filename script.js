const entitiesData = [
    {
        id: "c-corp",
        title: "Standard For-Profit Corporation (C-Corp)",
        category: "corporations",
        summary: "Formed to generate profit, authorized to issue shares, and requires formal corporate governance.",
        details: [
            "Requires formal governance including management by a board of directors.",
            "Authorized to issue shares of stock to shareholders.",
            "Subject to 'double taxation' at the federal level (corporate income is taxed, and dividends to shareholders are also taxed).",
            "Offers strong liability protection for owners, distinguishing personal assets from business liabilities."
        ]
    },
    {
        id: "close-corp",
        title: "Close Corporation",
        category: "corporations",
        summary: "A corporation that elects to bypass a traditional board of directors and is managed directly by shareholders.",
        details: [
            "Expressly elects to be governed as a close corporation in its formation documents.",
            "Allows the corporation to operate without a traditional board of directors.",
            "Managed directly by its shareholders under a specific shareholders' agreement.",
            "Often used by tightly-knit, small groups of owners who want corporate liability protection with fewer formalities."
        ]
    },
    {
        id: "pbc",
        title: "Public Benefit / Social Purpose Corp",
        category: "corporations",
        summary: "For-profit entity balancing shareholder financial interests with specific social or public benefits.",
        details: [
            "A for-profit corporation that expressly incorporates a social mission into its charter.",
            "Requires management to balance shareholders' pecuniary (financial) interests with specific social, environmental, or public benefits.",
            "The specific public benefit must be outlined in the entity's certificate of formation."
        ]
    },
    {
        id: "pc",
        title: "Professional Corporation (PC)",
        category: "corporations",
        summary: "Formed specifically to provide professional services that standard corporations are prohibited from rendering.",
        details: [
            "Designed for licensed professionals (e.g., accountants, lawyers, architects).",
            "Allows professionals to form a corporate structure while adhering to state licensing rules.",
            "Cannot be used for the practice of medicine by physicians in Texas (they generally form Professional Associations or PLLCs).",
            "Owners must be licensed to provide the specific professional service the corporation offers."
        ]
    },
    {
        id: "standard-llc",
        title: "Standard LLC",
        category: "llcs",
        summary: "The most commonly formed entity in Texas, offering flexible management, pass-through taxation, and limited liability.",
        details: [
            "Offers personal limited liability protection to its members without the rigid formalities of a corporation.",
            "Flexible management structures: can be 'member-managed' or 'manager-managed'.",
            "Generally enjoys 'pass-through taxation', meaning profits and losses are reported on the owners' personal tax returns, avoiding double taxation.",
            "The most popular choice for small to medium-sized businesses in Texas due to its flexibility."
        ]
    },
    {
        id: "series-llc",
        title: "Series LLC",
        category: "llcs",
        summary: "An LLC that establishes designated series to visually isolate liabilities, assets, and operations.",
        details: [
            "Allows the creation of distinct series (Protected Series or Registered Series) within a single Master LLC.",
            "Forms internal liability shields; the debts and liabilities of one series cannot typically be enforced against the assets of another series or the Master LLC.",
            "Highly popular among real estate investors (e.g., holding each property in a separate series) and founders running multiple distinct ventures.",
            "Reduces the administrative burden and cost of forming entirely separate LLCs for different assets."
        ]
    },
    {
        id: "pllc",
        title: "Professional Limited Liability Company (PLLC)",
        category: "llcs",
        summary: "An LLC designed specifically for licensed professionals providing professional services.",
        details: [
            "Combines the flexibility and pass-through taxation of an LLC with the specific regulatory requirements for licensed professionals.",
            "All members of the PLLC must be licensed to practice the specific profession in Texas.",
            "Commonly used by doctors, lawyers, accountants, and engineers.",
            "Shields members from personal liability for the debts of the business and the malpractice of OTHER members (though a member is still liable for their own malpractice)."
        ]
    },
    {
        id: "llp",
        title: "Limited Liability Partnership (LLP)",
        category: "partnerships",
        summary: "A partnership structure favored by professional firms to protect partners from the negligence of other partners.",
        details: [
            "Commonly used by professional firms such as law firms and accounting firms.",
            "Provides a liability shield that protects individuals from personal liability for the malpractice, negligence, or misconduct of other partners.",
            "Differs from an LLC in its liability shield nuances depending on the exact nature of the business and state laws."
        ]
    },
    {
        id: "lllp",
        title: "Limited Liability Limited Partnership (LLLP)",
        category: "partnerships",
        summary: "A limited partnership that registers as an LLP to provide liability protection to its general partners.",
        details: [
            "A hybrid structure based on a traditional Limited Partnership (LP).",
            "In a standard LP, General Partners have unlimited personal liability. An LLLP addresses this core vulnerability.",
            "By registering as an LLLP, the entity gives its general partners a liability shield they wouldn't otherwise have, without needing to convert the entire business to a completely different corporate structure."
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    
    const grids = {
        corporations: document.getElementById('grid-corporations'),
        llcs: document.getElementById('grid-llcs'),
        partnerships: document.getElementById('grid-partnerships')
    };

    // Render cards
    entitiesData.forEach(entity => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = entity.id;

        card.innerHTML = `
            <div class="card-title">${entity.title}</div>
            <div class="card-summary">${entity.summary}</div>
            <div class="card-footer">
                <span class="card-action">View Details <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></span>
            </div>
        `;

        card.addEventListener('click', () => openModal(entity));
        
        if (grids[entity.category]) {
            grids[entity.category].appendChild(card);
        }
    });

    // Modal logic
    const modalOverlay = document.getElementById('entityModal');
    const modalClose = document.getElementById('modalClose');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');

    function openModal(entity) {
        // Map category to a readable label
        const labels = {
            corporations: "Corporation",
            llcs: "Limited Liability Company",
            partnerships: "Partnership"
        };
        
        modalCategory.textContent = labels[entity.category] || "Entity";
        modalTitle.textContent = entity.title;
        
        let detailsHtml = '<div class="modal-section"><h4>Key Characteristics & Highlights</h4><ul>';
        entity.details.forEach(detail => {
            detailsHtml += `<li>${detail}</li>`;
        });
        detailsHtml += '</ul></div>';
        
        modalContent.innerHTML = detailsHtml;
        
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    
    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
});