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
      title: Buat Proyekmu dengan SnoveLab
      text: 3D Printing - IoT Design - Web Design
      primary_action:
        text: Temukan kami di Bandung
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
            Website telah  
            kami buat 
        - statistic: "100+"
          description: |
            Proyek  
            Otomasi dan IoT
        - statistic: "4+"
          description: |
            Tahun di  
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
        - title: Realisasikan Desainmu
          text: 3D Print desainmu tanpa ribet
          feature_icon: check
          features:
            - "Qualitas Terbaik"
            - "Cepat"
            - "Satu atau Multi Warna"
            - "PLA+, PETG, TPU, ASA, dll"
          # Upload image to `assets/media/` and reference the filename here
          image: 3DPrint.jpg
          button:
            text: Panduan
            url: /blog/3dprinting-guide/
        - title: Minta Penawaran Untuk Desainmu
          text: Kirimkan filemu untuk mendapatkan harga terbaik dari kami
          feature_icon: bolt
          features:
            - "Penawaran Instan"
            - "Bantuan Cek Desain Untuk Print"
            - "Mendukung Berbagai Jenis File STEP, STL, 3MF, etc"
          # Upload image to `assets/media/` and reference the filename here
          image: exampleprint.jpg
          button:
            text: Kirim File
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
        - title: Akses Proyekmu Melalui Internet 
          text: Solusi IoT untuk Bisnis dan Produkmu
          feature_icon: check
          features:
            - "MQTT atau HTTP"
            - "OTA Enabled"
            - "Desain Keseluruhan maupun Hardware Saja"
            - "Custom Sensor"
            - "4G, WiFi, GPRS Connectivity"
          # Upload image to `assets/media/` and reference the filename here
          image: projectwithbox.jpg
          button:
            text: Konsultasi
            url: https://wa.me/6285862026925
        - title: Module Proyek
          text: Module-module yang dibuat dengan ketelitian untuk proyekmu
          feature_icon: bolt
          features:
            - "QC Checked"
            - "Ukuran Kecil"
            - "Arduino IDE Library and examples untuk modules"
          # Upload image to `assets/media/` and reference the filename here
          image: module.jpg
          button:
            text: Lihat Katalog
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
          text: Solusi Web dan App untuk Sistem IoT
          feature_icon: check
          features:
            - "PWA (Progressive Web App)"
            - "Kompatible dengan Android dan Windows"
            - "Monitor Perangkat IoT"
            - "Custom Desain Dashboard"
            - "Playstore"
          # Upload image to `assets/media/` and reference the filename here
          image: iotwebapp2.png
          button:
            text: Konsultasi
            url: https://wa.me/6285862026925
        - title: Custom Aplikasi Bisnis
          text: Aplikasi Custom untuk Keperluan Bisnis Anda
          feature_icon: bolt
          features:
            - "Desain Sesuai Kebutuhan Bisnis"
            - "Android dan Windows App"
            - "Customized Actions for You"
          # Upload image to `assets/media/` and reference the filename here
          image: erp.png
          button:
            text: Konsultasi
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
