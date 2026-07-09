import type { Metadata } from 'next';
import BlogPost from '@/components/BlogPost';
import { getBlogLanguages } from '@/lib/hreflangMap';

// German blog post data
const blogPostsData: {
    [key: string]: {
        title: string;
        description: string;
        keywords: string[];
        content: string;
        author: string;
        authorRole: string;
        date: string;
        readTime: string;
        category: string;
        tags: string[];
        image: string;
    }
} = {
    'why-open-source-e-signatures-matter': {
        title: 'Warum Open-Source E-Signaturen für Unternehmenssicherheit wichtig sind',
        description: 'Erfahren Sie, warum führende Unternehmen Open-Source E-Signatur-Plattformen gegenüber proprietären Lösungen wählen.',
        keywords: ['Open-Source E-Signatur', 'Unternehmenssicherheit', 'Datensouveränität'],
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80',
        content: `
# Warum Open-Source E-Signaturen für Unternehmenssicherheit wichtig sind

In einer Zeit, in der Datenverletzungen Unternehmen durchschnittlich 4,45 Millionen Dollar kosten, überdenken Unternehmen ihren Ansatz zur Dokumentenunterzeichnung.

## Die versteckten Risiken proprietärer E-Signatur-Plattformen

Wenn Sie eine Closed-Source E-Signatur-Plattform verwenden, vertrauen Sie Ihre Verträge und Kundendaten einer Black Box an.

## Der Open-Source-Vorteil

Open-Source E-Signatur-Plattformen wie Space Sign bieten ein grundlegend anderes Sicherheitsmodell:

### 1. Vollständige Code-Transparenz
Jede Codezeile ist öffentlich einsehbar.

### 2. Community-getriebene Sicherheit
Mit Tausenden von Entwicklern, die den Code überprüfen, werden Schwachstellen schneller gefunden und behoben.

### 3. Echte Datensouveränität
Self-Hosting bedeutet, dass Ihre Dokumente niemals Ihre Infrastruktur verlassen.

---

*Bereit, Open-Source E-Signaturen zu erkunden? [Starten Sie Ihre kostenlose Testversion](/de/pricing) oder [fordern Sie eine Demo an](/de/request-a-demo).*
    `,
        author: 'Sarah Chen',
        authorRole: 'Sicherheitsarchitektin',
        date: '8. Januar 2026',
        readTime: '8 Min. Lesezeit',
        category: 'Sicherheit',
        tags: ['Open Source', 'Sicherheit', 'Enterprise', 'Compliance'],
    },
    'ai-document-analysis-future': {
        title: 'Wie KI-Dokumentanalyse die Vertragsprüfung revolutioniert',
        description: 'KI-gestützte Dokumentanalyse kann Verträge in Sekunden statt Stunden prüfen.',
        keywords: ['KI Dokumentanalyse', 'Vertragsprüfung', 'Machine Learning'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
        content: `
# Wie KI-Dokumentanalyse die Vertragsprüfung revolutioniert

Das durchschnittliche Unternehmen verwaltet jederzeit über 40.000 aktive Verträge. Hier kommt die KI-gestützte Dokumentanalyse ins Spiel.

## Das Vertragsprüfungsproblem

Traditionelle Vertragsprüfung steht vor mehreren Herausforderungen:

- **Zeit:** Rechtsteams verbringen 60-80% ihrer Zeit mit routinemäßiger Vertragsprüfung
- **Konsistenz:** Verschiedene Prüfer können unterschiedliche Probleme markieren
- **Skalierung:** Menschen können Tausende von Verträgen nicht effizient prüfen

## Wie KI das Spiel verändert

Space Signs KI-Dokumentanalyse nutzt fortschrittliche Sprachmodelle.

### Kernfähigkeiten

**1. Risikoidentifikation**
KI markiert automatisch potenziell problematische Klauseln.

**2. Klauselextraktion**
Sofortige Identifizierung und Extraktion von Zahlungsbedingungen, Verlängerungsbedingungen und mehr.

---

*Erleben Sie KI-gestützte Dokumentanalyse. [Starten Sie heute kostenlos](/de/pricing).*
    `,
        author: 'Dr. Michael Ross',
        authorRole: 'KI-Forschungsleiter',
        date: '6. Januar 2026',
        readTime: '12 Min. Lesezeit',
        category: 'KI & Technologie',
        tags: ['KI', 'Machine Learning', 'Vertragsanalyse', 'Automatisierung'],
    },
};

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPostsData[slug];

    if (!post) {
        return {
            title: 'Artikel nicht gefunden | Space Sign Blog',
            description: 'Der gesuchte Blogartikel existiert nicht.',
        };
    }

    return {
        title: `${post.title} | Space Sign Blog`,
        description: post.description,
        keywords: post.keywords,
        alternates: {
            canonical: `/de/blog/${slug}`,
            languages: getBlogLanguages(slug),
        },
        openGraph: {
            title: post.title,
            description: post.description,
            type: 'article',
            images: [post.image],
        },
    };
}

export default async function GermanBlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = blogPostsData[slug];

    if (!post) {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Artikel nicht gefunden</h1>
                    <p className="text-gray-600 mb-8">Der gesuchte Blogartikel existiert nicht.</p>
                    <a href="/de/blog" className="px-6 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700">
                        Zurück zum Blog
                    </a>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white">
            <BlogPost post={post} slug={slug} />
        </main>
    );
}

export async function generateStaticParams() {
    return Object.keys(blogPostsData).map((slug) => ({
        slug,
    }));
}
