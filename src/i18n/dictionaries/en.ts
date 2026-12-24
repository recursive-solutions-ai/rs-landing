const en = {
	// Navigation
	'nav.home': 'Home',
	'nav.blog': 'Blog',
	'nav.contact': 'Contact',

	// Hero
	'hero.title': 'Welcome to Recursive Solutions',
	'hero.subtitle': 'AI-powered content, social media, and analytics, all managed for you.',
	'hero.cta.blog': 'Read Our Blog',
	'hero.cta.contact': 'Get in Touch',

	// Features
	'features.heading': 'Everything You Need to Grow',
	'features.ai.title': 'AI Blog Content',
	'features.ai.description': 'Automatically generated, SEO-optimized blog posts tailored to your business.',
	'features.social.title': 'Social Media Sync',
	'features.social.description': 'Keep your social profiles up to date across Instagram, LinkedIn, and Facebook.',
	'features.analytics.title': 'Analytics & Insights',
	'features.analytics.description': 'Track visitor engagement and content performance in real time.',

	// CTA
	'cta.heading': 'Ready to Get Started?',
	'cta.subtitle': 'Contact us today to learn how our AI-powered growth engine can transform your online presence.',
	'cta.button': 'Contact Us',

	// Blog
	'blog.heading': 'Blog',
	'blog.subtitle': 'Latest articles and insights',
	'blog.search.label': 'Search posts',
	'blog.no.posts': 'No posts found',
	'blog.clear.search': 'Clear search',
	'blog.back': 'Back to blog',
	'blog.post.not.found': 'Post Not Found',
	'blog.post.not.found.description': "The post you're looking for doesn't exist.",
	'blog.related.posts': 'Related posts',
	'blog.topics.label': 'Browse by topic',
	'blog.filed.under': 'Filed under',
	'blog.topic.title': '{topic}: articles and guides',
	'blog.topic.subtitle': '{count} articles about {topic}',
	'blog.topic.title.short': '{topic}: articles',
	'blog.topic.description.short': 'Browse {count} articles about {topic}: practical guides for professional services firms, from Recursive Solutions.',
	'blog.topic.description': 'Browse {count} articles about {topic}: practical guides on AI, automation and growth for professional services firms, from Recursive Solutions.',
	'blog.load.error': 'Failed to load posts: {error}',

	// Home
	'home.latest.blog': 'Latest from the Blog',
	'home.view.all': 'View all',
	'home.no.posts': 'No posts yet. Check back soon!',

	// Contact
	'contact.heading': 'Contact Us',
	'contact.subtitle': "We'd love to hear from you",
	'contact.load.error': 'Failed to load contact information',
	'contact.reach.direct': 'Reach us directly at',
	'contact.business.hours': 'Business Hours',
	'contact.info': 'Contact Information',

	// Page titles
	'page.privacy.policy': 'Privacy Policy',
	'page.terms.of.service': 'Terms of Service',
	'page.cookie.policy': 'Cookie Policy',
} as const

export default en

export type DictionaryKey = keyof typeof en
export type Dictionary = Record<DictionaryKey, string>
