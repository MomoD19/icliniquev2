// Shared Tailwind configuration for the iClinique static site.
// Loaded after the Tailwind Play CDN so tailwind.config is picked up before processing.
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-container-lowest": "#ffffff",
                "on-primary": "#ffffff",
                "secondary-container": "#e4e2e1",
                "primary-container": "#e22234",
                "on-tertiary-container": "#f9fdff",
                "tertiary": "#006576",
                "on-surface-variant": "#5d3f3e",
                "outline-variant": "#e6bdba",
                "on-secondary-fixed-variant": "#474747",
                "on-surface": "#1a1c1d",
                "tertiary-fixed-dim": "#77d3ea",
                "surface-container-high": "#e8e8ea",
                "surface": "#f9f9fb",
                "on-secondary": "#ffffff",
                "primary-fixed": "#ffdad7",
                "on-tertiary": "#ffffff",
                "on-tertiary-fixed-variant": "#004e5c",
                "apple-gray": "#86868B",
                "inverse-surface": "#2f3132",
                "on-secondary-fixed": "#1b1c1c",
                "secondary": "#5f5e5e",
                "tertiary-fixed": "#aaedff",
                "error-container": "#ffdad6",
                "surface-white": "#FFFFFF",
                "surface-dim": "#d9dadc",
                "surface-container-low": "#f3f3f5",
                "primary-fixed-dim": "#ffb3af",
                "surface-tint": "#bf0023",
                "secondary-fixed-dim": "#c8c6c6",
                "primary": "#bb0022",
                "tertiary-container": "#008095",
                "surface-bright": "#f9f9fb",
                "on-primary-fixed": "#410005",
                "on-primary-fixed-variant": "#930018",
                "secondary-fixed": "#e4e2e1",
                "on-primary-container": "#fffbff",
                "on-background": "#1a1c1d",
                "on-error-container": "#93000a",
                "surface-container-highest": "#e2e2e4",
                "error": "#ba1a1a",
                "on-secondary-container": "#656464",
                "inverse-on-surface": "#f0f0f2",
                "background": "#f9f9fb",
                "inverse-primary": "#ffb3af",
                "surface-variant": "#e2e2e4",
                "outline": "#916f6d",
                "on-tertiary-fixed": "#001f26",
                "success-whatsapp": "#25D366",
                "on-error": "#ffffff",
                "surface-container": "#eeeef0"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "container-max": "1200px",
                "section-padding": "80px",
                "gutter": "24px",
                "margin-mobile": "16px",
                "base": "8px"
            },
            "fontFamily": {
                "display-lg": ["Hanken Grotesk"],
                "headline-lg": ["Hanken Grotesk"],
                "headline-lg-mobile": ["Hanken Grotesk"],
                "body-md": ["Inter"],
                "label-caps": ["Inter"],
                "body-sm": ["Inter"]
            },
            "fontSize": {
                "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                "headline-lg-mobile": ["28px", { "lineHeight": "34px", "fontWeight": "600" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
            }
        }
    }
}
