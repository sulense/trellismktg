---
title: "Entity SEO and Semantic Search: The Basics"
description: "Semantic SEO has been covered all over the web by those far smarter than myself. That said, I feel a lot of content on semantic search, entities, and…"
pubDate: "2021-07-30"
category: "SEO"
categories: ["SEO"]
author: "Brooks Manley"
readTime: 7
featuredImage: ""
featuredImageWidth: 0
featuredImageHeight: 0
featuredImageAlt: "Entity SEO and Semantic Search: The Basics"
---

<p class="wp-block-paragraph">Semantic SEO has been covered all over the web by those far smarter than myself.</p>



<p class="wp-block-paragraph">That said, I feel a lot of content on semantic search, entities, and topical authority is either:</p>



<ul class="wp-block-list">
<li>Oversimplified (and sometimes inaccurate)</li>



<li>Just a little over the head of a noob like me (which is fine)</li>
</ul>



<p class="wp-block-paragraph">So I wanted to lay out what I hope is a little more accessible introduction to semantic search, while staying true to the complexities involved.</p>



<p class="wp-block-paragraph">But first, if you want more of a deep dive, check out:</p>



<ul class="wp-block-list">
<li><strong>Medium End:</strong> <a href="https://inlinks.net/p/semantic-seo-guide/">Semantic SEO Guide</a> &#8211; Dixon Jones</li>



<li><strong>Slightly Deeper:</strong> <a href="https://www.oncrawl.com/technical-seo/importance-topical-authority-semantic-seo/">Importance of Topical Authority: Semantic SEO Case Study</a> &#8211; Koray Tuğberk GÜBÜR</li>



<li><strong>The Deep End:</strong> <a href="https://www.seobythesea.com/category/semantic-search/">All of Bill Slawski&#8217;s Posts Related to Semantic SEO</a></li>
</ul>



<h2 class="wp-block-heading">What Is Semantic Search?</h2>



<p class="wp-block-paragraph">Semantic search is a search engine&#8217;s effort to uncover the underlying meaning of a page. Put simply, rather than matching a search to a page by counting the number of times a keyword is used, semantic search examines the <strong>underlying topic at hand</strong> and <strong>the intent of the search</strong>.</p>



<p class="wp-block-paragraph">To help you grasp the idea here, the opposite of semantic search might involve matching a query to a page based solely on how many times the phrase was used on the page, regardless what the page was actually about.</p>



<p class="wp-block-paragraph">In a non-semantic world, if you searched for &#8220;why should I take apple cider vinegar&#8221; you would likely get a page with that exact phrase plastered all over it. Note that the top result here doesn&#8217;t have exact text of the query anywhere on the page.</p>



<p class="wp-block-paragraph">But thanks to countless technologies, Google understands what the searcher is looking for by analyzing:</p>



<ul class="wp-block-list">
<li><strong>The topic / entity</strong> (apple cider vinegar)</li>



<li><strong>The search intent</strong> (why should I take it)</li>
</ul>



<figure class="wp-block-image aligncenter"></figure>



<p class="wp-block-paragraph"></p>



<p class="wp-block-paragraph">The Healthline article has taken the &#8220;angle&#8221; of benefits, which Google correctly matches to the searcher&#8217;s intent.</p>



<p class="wp-block-paragraph">Let&#8217;s look at another example of semantic search in action:</p>



<figure class="wp-block-image aligncenter"></figure>



<p class="wp-block-paragraph"></p>



<p class="wp-block-paragraph">&nbsp;</p>



<p class="wp-block-paragraph">When you search &#8220;who is the giant green guy in all the avengers movies,&#8221; Google returns a knowledge panel (along with a fancy lefthand sidebar – pretty new as of early 2021) for Mark Ruffalo. Now I know we&#8217;re all used to this by now, but take a step back and realize how impressive that is.</p>



<p class="wp-block-paragraph">Google was able to connect the dots between &#8220;green guy&#8221; and &#8220;avengers&#8221; to give us Mark Ruffalo, despite us not mentioning him or The Hulk by name. This can be largely attributed to Google&#8217;s Knowledge graph.</p>



<h2 class="wp-block-heading">Understanding Entities and the Knowledge Graph</h2>



<p class="wp-block-paragraph"><span>To understand semantic search well, we need to understand entities. Put really simply, entities are just things (or objects) – a person, place, thing, concept, or idea. In our examples above, apple cider vinegar, Mark Ruffalo, and The Hulk are all entities. Entities help Google understand the web.</span></p>



<p class="wp-block-paragraph">But often, relationships between entities are even more important for search.</p>



<p class="wp-block-paragraph">In order to organize entities and their relationship with each other, Google uses what&#8217;s called the Knowledge Graph. An entity exists on a &#8220;node,&#8221; and its relationship to another entity is referred to as an &#8220;edge.&#8221;</p>



<figure class="wp-block-image aligncenter"></figure>



<p class="has-text-align-center wp-block-paragraph"><span><em><a href="https://ahrefs.com/blog/google-knowledge-graph">From Ahrefs</a></em></span></p>



<p class="wp-block-paragraph"><span>Let&#8217;s look at the search “who is the president” (searched from a U.S. IP address) to better understand the knowledge graph and entities.</span></p>



<figure class="wp-block-image aligncenter"></figure>



<p class="wp-block-paragraph"><span></span></p>



<p class="wp-block-paragraph">Similar to our Hulk search above, we get a snippet with Joe Biden.</p>



<p class="wp-block-paragraph">It&#8217;s clear from the snippet that Google associates Joe Biden with the office of the President of the United States. These are both known entities within the Knowledge graph connected by the edge &#8220;officeholder.&#8221; Officeholder itself isn&#8217;t an entity, but it defines the connection between the two.</p>



<p class="wp-block-paragraph">Note that &#8220;president&#8221; itself isn&#8217;t a known entity, and that there are different presidents around the world. We didn&#8217;t search &#8220;President of the United States,&#8221; right? So how did Google know what to serve us?</p>



<p class="wp-block-paragraph">Google recognizes the term &#8220;president,&#8221; as a synonym for the entity &#8220;President of the United States&#8221; thanks to our search being made in the US.</p>



<p class="wp-block-paragraph">So how does Google know those two entities are related? How do they construct the knowledge graph? We don&#8217;t know for certain (it&#8217;s not documented explicitly), but we have some strong theories:</p>



<ul class="wp-block-list">
<li>We believe <strong>Wikipedia</strong> is used as a highly trusted source for the knowledge graph. If there&#8217;s a Wikipedia page for it, it&#8217;s likely a known entity. And if there&#8217;s not a Wikipedia page for something, it&#8217;s probably not an entity. But that doesn&#8217;t mean it&#8217;s not a topic Google understands well.</li>



<li>It&#8217;s likely Google uses some more <strong>advanced version of Latent Semantic Indexing</strong> and co-citation. Put in an oversimplified way: If certain words are frequently used alongside other words throughout the web (like &#8220;president&#8221; and &#8220;Biden&#8221;), Google can assume there&#8217;s a correlation.</li>



<li>I&#8217;d also imagine <strong>Google uses search data</strong> and user data to confirm connections. If the majority of searches for &#8220;Alphabet&#8221; result in clicks on articles about &#8220;Google,&#8221; they&#8217;re probably related. (<em>Whether or not they use CTR as a ranking factor is a different conversation.</em>)</li>
</ul>



<p class="wp-block-paragraph">How important are entities when it comes to SEO? Some believe Google has already (or will soon) move away from mobile-first indexing focused first and foremost on URLs to entity-first indexing focused first and foremost on entity hierarchy according to the knowledge graph.</p>



<p class="wp-block-paragraph">Cindy Krum goes into <em>awesome</em> detail on this <a href="https://mobilemoxie.com/blog/entity-first-indexing-mobile-first-crawling-1-of-5">in her blog series</a>.</p>



<h2 class="wp-block-heading">How Did We Get Here? Semantic Technologies in Google&#8217;s Algorithm</h2>



<p class="wp-block-paragraph">I mentioned that there are hundreds (thousands? idk) of technologies at work in semantic search. Let&#8217;s look just a few big algorithm updates and a couple technologies that have paved the way. <em>Note: this list isn&#8217;t even close to exhaustive.</em></p>



<ul class="wp-block-list">
<li><strong>Brandy (2004): </strong>Brandy introduced LSI (latent semantic indexing). LSI is a method of analyzing a set of documents that keys in on the occurrence of words that appear together in order to better understand a word&#8217;s meaning – it helped Google understand the difference between a saw horse and a live horse by looking at similar words used around each. It&#8217;s pretty unlikely Google uses LSI in today&#8217;s algorithm, but more advanced technologies that have taken the concept further.</li>



<li><strong>Knowledge Graph (2012)</strong>: The introduction of the knowledge graph was a big step forward in semantic search. The knowledge graph is made up of entities and their relationship to each other. It helped turn Google&#8217;s understanding of &#8220;Dallas Cowboys&#8221; from a combination of two distinct words into a single entity (a football team). Google engineer Amit Singhal said, &#8220;[The Knowledge Graph is an] intelligent model that understands real-world entities and their relationships to one another: things, not strings.&#8221;</li>



<li><strong>Penguin (2012):</strong> The Penguin update focused primarily on link schemes and keyword stuffing, introducing technologies that sought to better understood the content and meaning of pages, rather than simply rewarding the page with the most instances of a certain keyword.</li>



<li><strong>Hummingbird (2013):</strong> Hummingbird was big for semantic search. Google described it as a complete overhaul of the core algorithm. Moz says Hummingbird <a href="https://moz.com/learn/seo/google-hummingbird">took semantic search from a concept to reality</a>. Its biggest hallmark was a heightened focus on intent through query rewriting. Rather than matching queries to keywords, Hummingbird focused on matching search context to results. &#8220;Where to get tacos&#8221; now gives you a far different SERP than &#8220;how to make tacos.&#8221; Now you can <a href="https://nolawebdesignseo.com/seo-keywords-target-page/">target multiple keywords with one page</a>.</li>



<li><strong>RankBrain (2015):</strong> If Hummingbird enhanced semantic search, RankBrain put it on steroids through machine learning. RankBrain looks at additional factors like the location of the searcher, search history, and the words of the query to better determine a searcher’s <em>true inten</em>t and deliver even more relevant results.</li>



<li><strong>BERT (2019)</strong>: The <a href="https://blog.google/products/search/search-language-understanding-bert/">introduction of BERT</a>, a technology called Bidirectional Encoder Representations from Transformers (and other, similar technologies), took search intent and conversational search to a new level – particularly with a focus on previously &#8220;less important words&#8221; like conjunctions and their placements in the query. For instance, prior to BERT, a query like &#8220;brazil traveler to usa need a visa&#8221; likely wouldn&#8217;t have placed enough emphasis on the word &#8220;to&#8221; and given you US-centric results rather than help for a Brazilian. Now, the intent is better understood, giving us more helpful SERPs. Whether or not BERT itself dramatically impacted search, we now know that NLP (Natural Language Processing) technologies are being used in a big way.</li>
</ul>



<h2 class="wp-block-heading">Semantic SEO Strategies</h2>



<p class="wp-block-paragraph">So what does semantic search mean for SEO strategies? I won&#8217;t go into too much detail here, but will introduce some popular strategies for ranking based on semantic search:</p>



<ul class="wp-block-list">
<li>Get a Wikipedia listing &#8211; <a href="https://inlinks.net/p/earning-a-wikipedia-listing/">read how from Dixon Jones</a></li>



<li>Use structured data &#8211; <a href="https://moz.com/blog/writing-structured-data-guide">get an intro from Moz if you&#8217;re not familiar</a></li>



<li>Build topical clusters &#8211; <a href="https://blog.hubspot.com/marketing/topic-clusters-seo">read how from HubSpot</a></li>



<li>Optimize your internal linking strategy around topics &#8211; <a href="https://www.oncrawl.com/technical-seo/importance-topical-authority-semantic-seo/">read how from this case study</a></li>



<li>Write with Semantic SEO in mind &#8211; <a href="https://www.searchenginejournal.com/content-semantic-seo/201596/#close">read how from SEJ</a></li>



<li>Check out Google&#8217;s <a href="https://cloud.google.com/natural-language">NLP Demo</a></li>
</ul>



<h2 class="wp-block-heading">Semantic Search Isn&#8217;t Going Anywhere</h2>



<p class="wp-block-paragraph">I want to reiterate that semantic search isn&#8217;t new – Google has always used aspects of semantic search in their algorithms. But it has come a very long way in the last twenty years.</p>



<p class="wp-block-paragraph">And it&#8217;s not going anywhere.</p>



<p class="wp-block-paragraph">If you aren&#8217;t familiar with entities, Natural Language Processing, schema, and similar terms – and you do SEO for a living – it&#8217;s time to start digging in.</p>



<p class="wp-block-paragraph">And if you feel like it&#8217;s a bit too in the weeds and want some help implementing some helpful tactics on your site, get in touch with an <a href="/seo">SEO expert</a>. I&#8217;d be happy to help.</p>
