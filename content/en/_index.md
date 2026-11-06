---
title: 'Home'
date: 2025-07-23
type: landing

design:
  # Default section spacing
  spacing: "6rem"

sections:
  - block: hero
    content:
      title: Build Your Project with SnoveLab
      text: 3D Printing - IoT Design - Web Design
      primary_action:
        text: Find Us in Bandung
        url: https://g.co/kgs/5HdTMBH
        icon: map
      # secondary_action:
      #   text: Read the docs
      #   url: https://docs.hugoblox.com
      # announcement:
      #   text: "Find Us"
      #   link:
      #     text: "Map"
      #     url: "https://g.co/kgs/5HdTMBH"
    design:
      spacing:
        padding: [0, 0, 0, 0]
        margin: [0, 0, 0, 0]
      # For full-screen, add `min-h-screen` below
      css_class: "dark"
      background:
        color: "navy"
        image:
          # Add your image background to `assets/media/`.
          filename: /hero.jpg
          filters:
            brightness: 0.38
  - block: stats
    content:
      items:
        - statistic: "30+"
          description: |
            Websites built  
            with us 
        - statistic: "100+"
          description: |
            Automation and IoT  
            Projects  
        - statistic: "4+"
          description: |
            Years on  
            3D Printing
    design:
      # Section background color (CSS class)
      css_class: "bg-gray-00 dark:bg-gray-800"
      # Reduce spacing
      spacing:
        padding: ["1rem", 0, "1rem", 0]
  # - block: features
  #   id: 3d-printing
  #   content:
  #     title: 3D Printing
  #     text: Build your site with blocks 🧱
  #     items:
  #       - name: Optimized SEO
  #         icon: magnifying-glass
  #         description: Automatic sitemaps, RSS feeds, and rich metadata take the pain out of SEO and syndication.
  #       - name: Fast
  #         icon: bolt
  #         description: Super fast page load with Tailwind CSS and super fast site building with Hugo.
  #       - name: Easy
  #         icon: sparkles
  #         description: One-click deployment to GitHub Pages. Have your new website live within 5 minutes!
  #       - name: No-Code
  #         icon: code-bracket
  #         description: Edit and design your site just using rich text (Markdown) and configurable YAML parameters.
  #       - name: Highly Rated
  #         icon: star
  #         description: Rated 5-stars by the community.
  #       - name: Swappable Blocks
  #         icon: rectangle-group
  #         description: Build your pages with blocks - no coding required!
  - block: cta-image-paragraph
    id: 3d-printing
    content:
      items:
        - title: Realize your design
          text: 3D Print your design without hassle
          feature_icon: check
          features:
            - "High Quality"
            - "Fast"
            - "Single or Multi Color"
            - "PLA+, PETG, TPU, ASA, etc"
          # Upload image to `assets/media/` and reference the filename here
          image: 3DPrint.jpg
          button:
            text: Guide
            url: /en/blog/3dprinting-guide/
        - title: Quote Your Design
          text: Send your file to get your price
          feature_icon: bolt
          features:
            - "Fast Quote"
            - "Design Printability Check"
            - "Support STEP, STL, 3MF, etc"
          # Upload image to `assets/media/` and reference the filename here
          image: exampleprint.jpg
          button:
            text: Send File
            url: https://wa.me/6285862026925
    design:
      # Section background color (CSS class)
      css_class: "bg-gray-100 dark:bg-gray-900"
      spacing:
          padding: [0, 0, 0, 0]

  - block: cta-image-paragraph
    id: iot-solutions
    content:
      items:
        - title: Connect your Project to Internet with IoT
          text: IoT solutions for your business and products
          feature_icon: check
          features:
            - "MQTT or HTTP Enabled"
            - "OTA Enabled"
            - "All in one or hardware only solutions"
            - "Custom sensors"
            - "4G, WiFi, GPRS Connectivity"
          # Upload image to `assets/media/` and reference the filename here
          image: projectwithbox.jpg
          button:
            text: Consult
            url: https://wa.me/6285862026925
        - title: Project Modules
          text: Carefully made modules for your IoT Project
          feature_icon: bolt
          features:
            - "QC Checked"
            - "Small form factor"
            - "Arduino IDE Library and examples for modules"
          # Upload image to `assets/media/` and reference the filename here
          image: module.jpg
          button:
            text: View Catalog
            url: https://www.tokopedia.com/snove-lab/etalase/module
    design:
      # Section background color (CSS class)
      css_class: "dark:bg-gray-100"
      spacing:
          padding: [0, 0, 0, 0]

  - block: cta-image-paragraph
    id: web-development
    content:
      items:
        - title: IoT Web App Dashboard
          text: Web and App Solutions for IoT system
          feature_icon: check
          features:
            - "PWA (Progressive Web App)"
            - "Android and Windows Compatible"
            - "Monitor your IoT Devices"
            - "Custom Dashboard Design"
            - "Playstore"
          # Upload image to `assets/media/` and reference the filename here
          image: iotwebapp2.png
          button:
            text: Consult
            url: https://wa.me/6285862026925
        - title: Custom Business App
          text: Custom App for your business needs
          feature_icon: bolt
          features:
            - "Designed for your business"
            - "Android and Windows App"
            - "Customized Actions for You"
          # Upload image to `assets/media/` and reference the filename here
          image: erp.png
          button:
            text: Consult
            url: https://wa.me/6285862026925
    design:
      # Section background color (CSS class)
      css_class: "bg-gray-100 dark:bg-gray-900"
      spacing:
          padding: [0, 0, 0, 0]

  # - block: testimonials
  #   content:
  #     title: ""
  #     text: ""
  #     items:
  #       - name: "Hugo Smith"
  #         role: "Marketing Executive at X"
  #         # Upload image to `assets/media/` and reference the filename here
  #         image: "testimonial-1.jpg"
  #         text: "Awesome, so easy to use and saved me so much work with the swappable pre-designed sections!"
  #   design:
  #     spacing:
  #       # Reduce bottom spacing so the testimonial appears vertically centered between sections
  #       padding: ["6rem", 0, 0, 0]
  - block: cta-card
    content:
      title: Find Us!
      text: Jl. Sarijadi Baru III No.8, Sukarasa, Kec. Sukasari, Kota Bandung, Jawa Barat 40152
            (+62-858-6202-6925)
      button:
        text: 📍Map
        url: https://g.co/kgs/5HdTMBH
    design:
      card:
        # Card background color (CSS class)
        css_class: "bg-primary-900"
        css_style: ""
---
