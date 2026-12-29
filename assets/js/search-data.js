// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order. * equal contribution; # corresponding author.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-aaai-2026-student-travel-award",
        
          title: "AAAI 2026 Student Travel Award",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-national-scholarship-top-1",
          title: 'National Scholarship (Top 1%)',
          description: "",
          section: "News",},{id: "news-national-scholarship-top-1",
          title: 'National Scholarship (Top 1%)',
          description: "",
          section: "News",},{id: "news-china-telecom-scholarship-top-1",
          title: 'China Telecom Scholarship (Top 1%)',
          description: "",
          section: "News",},{id: "news-outstanding-master-s-graduate-amp-amp-thesis-top-1",
          title: 'Outstanding Master’s Graduate &amp;amp;amp; Thesis (Top 1%)',
          description: "",
          section: "News",},{id: "news-iclr-2024-student-travel-award",
          title: 'ICLR 2024 Student Travel Award',
          description: "",
          section: "News",},{id: "news-neurips-2024-top-reviewer",
          title: 'NeurIPS 2024 Top-Reviewer.',
          description: "",
          section: "News",},{id: "news-icra-2025-student-travel-award",
          title: 'ICRA 2025 Student Travel Award',
          description: "",
          section: "News",},{id: "news-superodometryv2-has-been-accepted-to-science-robotics-this-is-my-first-submission-to-a-science-sub-journal-accepted-on-the-first-try-sparkles-smile",
          title: 'SuperOdometryV2 has been accepted to Science Robotics. This is my first submission to...',
          description: "",
          section: "News",},{id: "news-aaai-2026-student-travel-award",
          title: 'AAAI 2026 Student Travel Award',
          description: "",
          section: "News",},{id: "news-unif-2-ace-has-been-accepted-to-iclr-2026-congratulations-junzhe-sparkles-smile-specifically-the-grouped-moe-technique-proposed-in-our-unif-2-ace-to-handle-the-fundamental-pattern-conflicts-in-unified-models-is-adopted-in-bagel-developed-by-a-world-class-ai-team-bytedance-tiktok-seed",
          title: 'UniF$^2$ace has been accepted to ICLR 2026. Congratulations, junzhe! :sparkles: :smile: Specifically, The...',
          description: "",
          section: "News",},{id: "news-gsrender-has-been-accepted-to-icra-2026-congratulations-qianpu-sparkles-smile",
          title: 'GSRender has been accepted to ICRA 2026. Congratulations, Qianpu!  :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-yo-city-has-been-accepted-to-cvpr-2026-congratulations-keyang-sparkles-smile",
          title: 'Yo’City has been accepted to CVPR 2026. Congratulations, Keyang! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-being-invited-to-serve-as-reviewer-for-ieee-transactions-on-robotics-t-ro-top-journal-in-robotics-sparkles-smile",
          title: 'Being invited to serve as reviewer for IEEE Transactions on Robotics (T-RO)(Top journal...',
          description: "",
          section: "News",},{id: "news-being-invited-to-serve-as-reviewer-for-international-journal-of-robotics-research-ijrr-top-journal-in-robotics-sparkles-smile",
          title: 'Being invited to serve as reviewer for International Journal of Robotics Research (IJRR)(Top...',
          description: "",
          section: "News",},{id: "news-being-invited-to-serve-as-area-chair-for-neurips-2026-sparkles-smile",
          title: 'Being invited to serve as Area Chair for NeurIPS 2026. :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-streaming4d-has-been-accepted-to-the-cvpr-2026-4d-vision-4dv-workshop-workshop-congratulations-xiaoyan-sparkles-smile",
          title: 'Streaming4D has been accepted to the CVPR 2026 4D Vision (4DV) Workshop. Workshop...',
          description: "",
          section: "News",},{id: "news-visnec-and-ibla-have-been-accepted-to-eccv-2026-congratulations-mingjia-and-mingkang-sparkles-smile",
          title: 'VisNec and IBLA have been accepted to ECCV 2026. Congratulations, Mingjia and Mingkang!...',
          description: "",
          section: "News",},{id: "news-being-invited-to-serve-as-program-committee-for-aaai-2027-sparkles-smile",
          title: 'Being invited to serve as Program Committee for AAAI 2027. :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-vae-lfa-have-been-accepted-to-neurips-2026-and-we-release-the-code-congratulations-xiaoce-sparkles-smile",
          title: 'VAE-LFA have been accepted to NeurIPS 2026, and we release the code. Congratulations,...',
          description: "",
          section: "News",},{id: "news-being-invited-to-serve-as-area-chair-for-icml-2027-sparkles-smile",
          title: 'Being invited to serve as Area Chair for ICML 2027. :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-invited-to-serve-on-the-program-committee-pc-of-ijcai-2027-sparkles-smile",
          title: 'Invited to serve on the Program Committee (PC) of IJCAI 2027. :sparkles: :smile:...',
          description: "",
          section: "News",},{id: "news-our-preprint-mkd2world-is-now-available-on-arxiv-code",
          title: 'Our preprint MKD2World is now available on arXiv. Code',
          description: "",
          section: "News",},{id: "news-invited-to-serve-as-a-shepherd-for-rss-2027-sparkles-smile",
          title: 'Invited to serve as a Shepherd for RSS 2027. :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-our-preprint-angularfm-is-now-available-on-arxiv-project-page",
          title: 'Our preprint AngularFM is now available on arXiv. Project page',
          description: "",
          section: "News",},{id: "news-our-preprint-genvla-is-now-available-on-arxiv-project-page",
          title: 'Our preprint GenVLA is now available on arXiv. Project page',
          description: "",
          section: "News",},{id: "news-triocl-has-been-accepted-to-icme-2026-and-is-now-available-in-ieee-xplore-congratulations-yanxiang-sparkles-smile",
          title: 'TrioCL has been accepted to ICME 2026 and is now available in IEEE...',
          description: "",
          section: "News",},{id: "news-our-moequant-and-ostquant-methods-are-now-supported-in-the-official-release-of-modelcloud-s-gpt-qmodel-v7-14-0-available-on-pypi-the-release-includes-moequant-s-ebss-agq-calibration-and-ostquant-s-w4a16-stage-rocket-sparkles",
          title: 'Our MoEQuant and OSTQuant methods are now supported in the official release of...',
          description: "",
          section: "News",},{id: "news-plumegs-has-been-accepted-to-aaai-2027-congratulations-ziyu-sparkles-smile",
          title: 'PlumeGS has been accepted to AAAI 2027. Congratulations, Ziyu! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-our-preprint-coordae-is-now-available-on-arxiv-sparkles-smile",
          title: 'Our preprint CoordAE is now available on arXiv. :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-tftrack-has-been-accepted-to-ieee-robotics-and-automation-letters-ra-l-and-the-code-is-available-congratulations-zhaofeng-sparkles-smile",
          title: 'TFTrack has been accepted to IEEE Robotics and Automation Letters (RA-L), and the...',
          description: "",
          section: "News",},{id: "news-our-preprint-uni-mapx-is-now-available-on-arxiv-uni-mapx-achieves-98-58-the-highest-score-in-our-comparison-with-the-robodojo-agent-track-leaderboard-the-code-is-now-publicly-available-trophy-sparkles-smile",
          title: 'Our preprint Uni-MapX is now available on arXiv. Uni-MapX achieves 98.58, the highest...',
          description: "",
          section: "News",},{id: "news-egoomniworld-has-been-accepted-to-iclr-2027-congratulations-songruo-sparkles-smile",
          title: 'EgoOmniWorld has been accepted to ICLR 2027. Congratulations, Songruo! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "news-invited-to-serve-as-a-reviewer-for-the-conference-on-parsimony-and-learning-cpal-2027-sparkles-smile",
          title: 'Invited to serve as a Reviewer for the Conference on Parsimony and Learning...',
          description: "",
          section: "News",},{id: "news-trackm3d-has-been-accepted-to-ieee-transactions-on-image-processing-tip-and-the-code-is-available-congratulations-jiahao-sparkles-smile",
          title: 'TrackM3D has been accepted to IEEE Transactions on Image Processing (TIP), and the...',
          description: "",
          section: "News",},{id: "news-our-preprint-uni-memrsi-is-now-available-on-arxiv-by-combining-recursive-self-improvement-rsi-with-reusable-skill-memory-uni-memrsi-substantially-reduces-redundant-planning-and-model-calls-while-improving-task-success-rates-and-execution-efficiency-the-project-page-is-also-available-robot-rocket-sparkles",
          title: 'Our preprint Uni-MemRSI is now available on arXiv. By combining recursive self-improvement (RSI)...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
