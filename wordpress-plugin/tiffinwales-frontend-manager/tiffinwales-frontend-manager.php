<?php
/**
 * Plugin Name: Tiffin Wales Frontend Manager
 * Plugin URI: https://tiffinwales.com
 * Description: Safe, visual no-code editor to manage your entire Tiffin Wales Next.js website (Locations, Hero, Weekly Menu, Extra Delights, Service Areas, Delivery & Footer) with WordPress Media Picker, 5-version Undo History, and Instant Live Sync.
 * Version: 1.0.0
 * Author: Tiffin Wales
 * License: GPL v2 or later
 */

if (!defined('ABSPATH')) {
    exit;
}

define('TW_FM_VERSION', '1.0.0');
define('TW_FM_OPTION_KEY', 'tw_frontend_site_config');
define('TW_FM_HISTORY_KEY', 'tw_frontend_site_config_history');
define('TW_FM_SYNC_KEY', 'tw_frontend_sync_settings');

class TiffinWales_Frontend_Manager {

    public function __construct() {
        add_action('admin_menu', [$this, 'register_admin_menu']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_admin_assets']);
        add_action('admin_post_tw_fm_save', [$this, 'handle_save']);
        add_action('admin_post_tw_fm_undo', [$this, 'handle_undo']);
        add_action('admin_post_tw_fm_reset', [$this, 'handle_reset']);
        add_action('admin_post_tw_fm_sync', [$this, 'handle_manual_sync']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
    }

    /**
     * Verified default configuration matching the live Tiffin Wales Next.js frontend.
     */
    public static function get_defaults() {
        return [
            'version' => 1,
            'branding' => [
                'brandName' => 'TIFFIN WALES',
                'brandTagline' => 'Homestyle Indian Meals',
                'logoUrl' => '/logo.png',
                'whatsappNumber' => '19783288409',
                'ratingText' => '4.9/5 Rating • 500+ Happy Diners',
                'instagramUrl' => 'https://instagram.com',
                'facebookUrl' => 'https://facebook.com',
                'copyrightText' => 'Tiffin Wales. All rights reserved.',
                'cambridgeBio' => 'Authentic, homestyle Indian meal delivery serving Cambridge, Harvard, MIT, Boston, and surrounding university quarters. Fresh daily cooking with zero preservatives.',
                'chelmsfordBio' => 'Authentic Pure Vegetarian Indian tiffin & street food kitchen serving Chelmsford, Lowell, Billerica, Westford & surrounding communities. Fresh daily cooking with zero preservatives.',
                'openLocationGateOnHome' => true,
            ],
            'locations' => [
                [
                    'slug' => 'cambridge',
                    'enabled' => true,
                    'name' => 'Cambridge & Boston',
                    'shortName' => 'Cambridge, MA',
                    'cuisine' => 'North Indian Homestyle (Veg & Non-Veg)',
                    'tagline' => 'Authentic North Indian home-cooked tiffins & 2–7 day meal plans with soft Rotis, Paneer & Chicken Curries, Dal Tadka, and Basmati Rice.',
                    'address' => '1001 Massachusetts Ave',
                    'city' => 'Cambridge',
                    'state' => 'MA',
                    'zip' => '02138',
                    'fullAddress' => '1001 Massachusetts Ave, Cambridge, MA 02138',
                    'phone' => '+1 (978) 328-8409',
                    'hours' => 'Mon–Sun: 11:00 AM – 3:00 PM | 5:00 PM – 10:00 PM',
                    'closedNote' => '',
                    'badge' => 'Flagship Kitchen',
                    'image' => '/locations/cambridge-kitchen.webp',
                    'highlights' => [
                        'Veg, Non-Veg & Mix Daily Tiffins',
                        '2–7 Days Multi-Day Meal Plans',
                        '30+ Curries, Naan, Roti & Mango Lassi',
                    ],
                ],
                [
                    'slug' => 'chelmsford',
                    'enabled' => true,
                    'name' => 'Chelmsford, MA',
                    'shortName' => 'Chelmsford, MA',
                    'cuisine' => '100% Pure Veg Tiffins & Street Food',
                    'tagline' => 'Fresh daily vegetarian tiffins with Veg or Paneer curry, Dal, Rice & Naan/Rotis — plus Butter Vada Pav, Dabeli, Bhaji Pav, Chole Bhature & Grilled Sandwiches.',
                    'address' => '90 Drum Hill Rd',
                    'city' => 'Chelmsford',
                    'state' => 'MA',
                    'zip' => '01824',
                    'fullAddress' => '90 Drum Hill Rd, Chelmsford, MA 01824',
                    'phone' => '+1 (978) 328-8409',
                    'hours' => 'Mon, Tue, Sun: 12 PM – 9 PM | Thu–Sat: 12 PM – 10 PM',
                    'closedNote' => 'Closed Wednesdays',
                    'badge' => 'New Kitchen • Pure Veg',
                    'image' => '/locations/chelmsford-kitchen.webp',
                    'highlights' => [
                        'Daily Veg Tiffin & Weekly 5-Tiffins ($70)',
                        'Butter Vada Pav, Dabeli & Mumbai Bhaji Pav',
                        'Grilled Sandwiches, Masala Chaas & Lassi',
                    ],
                ],
            ],
            'hero' => [
                'cambridge' => [
                    'titleLine1' => 'Indian Tiffin Service in Cambridge',
                    'titleHighlight' => 'Boston, Massachusetts',
                    'subtitle' => 'Fresh Homemade Indian Meals Delivered Daily across Harvard, MIT, Cambridge & Boston.',
                    'primaryBtnText' => 'Order Now',
                    'primaryBtnLink' => '/tiffin',
                    'secondaryBtnText' => 'Explore Weekly Menu',
                    'secondaryBtnLink' => '/#weekly-menu',
                    'heroImage' => '/hero-food-authentic.webp',
                ],
                'chelmsford' => [
                    'titleLine1' => 'Pure Veg Tiffin Service in',
                    'titleHighlight' => 'Chelmsford, Massachusetts',
                    'subtitle' => 'Fresh Homemade Pure Veg Tiffins, Weekly 5-Tiffins ($70), Butter Vada Pav, Dabeli & Street Food from 90 Drum Hill Rd, Chelmsford.',
                    'primaryBtnText' => 'Order Now',
                    'primaryBtnLink' => '/chelmsford',
                    'secondaryBtnText' => 'Snacks & Add-Ons',
                    'secondaryBtnLink' => '/menu',
                    'heroImage' => '/locations/chelmsford-kitchen.webp',
                ],
            ],
            'extraDelights' => [
                'cambridge' => [
                    ['id' => 'veg-speciality', 'title' => 'Veg Speciality', 'subtitle' => 'Add an extra portion of fresh, home-style veg sabji to make your meal more satisfying.', 'icon' => '🥗', 'image' => '/addons/veg-speciality.jpg', 'link' => '/menu?category=Veg'],
                    ['id' => 'non-veg-speciality', 'title' => 'Non-Veg Speciality', 'subtitle' => 'Add some extra flavor to your meal with a serving of freshly prepared non-veg dishes, cooked with authentic spices.', 'icon' => '🍗', 'image' => '/addons/non-veg-speciality.jpg', 'link' => '/menu?category=Non-Veg'],
                    ['id' => 'breads', 'title' => 'Breads', 'subtitle' => 'Add some Extra rotis, naan, parathas, and freshly prepared Indian breads served hot.', 'icon' => '🫓', 'image' => '/addons/breads.jpg', 'link' => '/menu?category=Breads'],
                    ['id' => 'mango-lassi', 'title' => 'Mango Lassi', 'subtitle' => 'Add some extra refreshment to your tiffin with our rich and creamy Mango Lassi, made fresh for the perfect meal pairing.', 'icon' => '🥤', 'image' => '/addons/mango-lassi.webp', 'link' => '/menu?category=Mango+Lassi'],
                    ['id' => 'samosa', 'title' => 'Samosa', 'subtitle' => 'Add some extra crunch with freshly made samosas, crispy on the outside and packed with flavorful filling.', 'icon' => '😋', 'image' => '/addons/samosa.webp', 'link' => '/menu?category=Samosa'],
                ],
                'chelmsford' => [
                    ['id' => 'special-snacks', 'title' => 'Vada Pav & Dabeli', 'subtitle' => 'Signature 4-piece Butter Vada Pav & authentic Kutchi Dabeli packs toasted fresh to order.', 'icon' => '🥟', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp', 'link' => '/menu?category=Special+Snacks'],
                    ['id' => 'pav-bhaji', 'title' => 'Pav Bhaji & Chole Bhature', 'subtitle' => 'Iconic Mumbai butter-toasted Bhaji Pav and Punjabi Chole Bhature cooked fresh daily.', 'icon' => '🍛', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp', 'link' => '/menu?category=Pav+Bhaji+%26+Chole+Bhature'],
                    ['id' => 'sandwiches', 'title' => 'Grilled Sandwiches', 'subtitle' => 'Mumbai-style Bombay Veg, Masala Toast, Veg Cheese Grill & Paneer Tikka Grill Sandwiches.', 'icon' => '🥪', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp', 'link' => '/menu?category=Sandwiches'],
                    ['id' => 'drinks', 'title' => 'Chaas & Lassi', 'subtitle' => 'Refreshing homemade Masala Chaas, Sweet Lassi, and Alphonso Mango Lassi.', 'icon' => '🥤', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi.webp', 'link' => '/menu?category=Drinks'],
                    ['id' => 'other-addons', 'title' => 'Naan & Gulab Jamun', 'subtitle' => 'Extra Butter Naan, single Cheese Vada Pav, single Dabeli, and warm Gulab Jamun.', 'icon' => '🍮', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp', 'link' => '/menu?category=Other+Add-ons'],
                ],
            ],
            'serviceAreas' => [
                'cambridge' => [
                    ['title' => 'Cambridge (Core Service Radius)', 'zips' => '02138, 02139, 02140, 02141, 02142', 'neighborhoods' => 'Harvard Sq, MIT, Central Sq, Kendall Sq, Porter Sq, Inman Sq', 'badge' => 'Daily Delivery'],
                    ['title' => 'Somerville & Davis Sq', 'zips' => '02143, 02144, 02145', 'neighborhoods' => 'Davis Square, Union Square, Spring Hill, East Somerville', 'badge' => 'Low Flat Fee'],
                    ['title' => 'Boston & University Quarters', 'zips' => '02215, 02115, 02116, 02114, 02111', 'neighborhoods' => 'Boston University, Fenway, Northeastern, Back Bay, Downtown', 'badge' => 'Daily Express'],
                    ['title' => 'Allston & Brighton', 'zips' => '02134, 02135', 'neighborhoods' => 'Harvard Ave, Commonwealth Ave, Cleveland Circle, Oak Square', 'badge' => 'Daily Express'],
                ],
                'chelmsford' => [
                    ['title' => 'Chelmsford & North Chelmsford', 'zips' => '01824, 01863', 'neighborhoods' => 'Drum Hill, Chelmsford Center, Vinal Square, East Chelmsford', 'badge' => 'Daily Delivery'],
                    ['title' => 'Lowell & UMass Lowell', 'zips' => '01850, 01851, 01852, 01854', 'neighborhoods' => 'UMass Lowell, Highlands, Downtown Lowell, Pawtucketville, Belvidere', 'badge' => 'Low Flat Fee'],
                    ['title' => 'Billerica & Tewksbury', 'zips' => '01821, 01862, 01876', 'neighborhoods' => 'Billerica Center, North Billerica, Tewksbury, Pinehurst', 'badge' => 'Daily Express'],
                    ['title' => 'Westford, Dracut & Tyngsborough', 'zips' => '01886, 01826, 01879', 'neighborhoods' => 'Westford, Dracut, Tyngsborough, Route 3 Corridor', 'badge' => 'Daily Express'],
                ],
            ],
            'weeklyMenu' => [
                'veg' => [
                    ['week' => 1, 'dishes' => [['Chana Masala', ''], ['Aloo Gobi', ''], ['Dal Tadka', ''], ['Aloo Methi', ''], ['Aloo Jeera', ''], ['Punjabi Kadhi Pakora', ''], ['Paneer Butter Masala', '']]],
                    ['week' => 2, 'dishes' => [['Bhindi Masala', ''], ['Malai Kofta', ''], ['Dal Makhani', ''], ['Shahi Paneer', ''], ['Aloo Gobi', ''], ['Chana Masala', ''], ['Kadhai Paneer', '']]],
                    ['week' => 3, 'dishes' => [['Rajma Masala', ''], ['Aloo Jeera', ''], ['Matar Paneer', ''], ['Punjabi Kadhi Pakora', ''], ['Dal Tadka', ''], ['Aloo Methi', ''], ['Shahi Paneer', '']]],
                    ['week' => 4, 'dishes' => [['Baingan Bharta', ''], ['Chana Masala', ''], ['Palak Paneer', ''], ['Bhindi Masala', ''], ['Dal Makhani', ''], ['Malai Kofta', ''], ['Paneer Tikka Masala', '']]],
                ],
                'nonveg' => [
                    ['week' => 1, 'dishes' => [['Chicken Curry', ''], ['Butter Chicken', ''], ['Chicken Kadhai', ''], ['Chicken Achari Curry', ''], ['Lamb Bhuna Gosht', ''], ['Chicken Madras', ''], ['Goat Achari Curry', '']]],
                    ['week' => 2, 'dishes' => [['Butter Chicken', ''], ['Chicken Dhaniwal Korma', ''], ['Lamb Kadhai', ''], ['Chicken Curry', ''], ['Chicken Kadhai', ''], ['Shrimp Kadhai', ''], ['Lamb Achari Curry', '']]],
                    ['week' => 3, 'dishes' => [['Chicken Achari Curry', ''], ['Chicken Madras', ''], ['Butter Chicken', ''], ['Lamb Bhuna Gosht', ''], ['Chicken Dhaniwal Korma', ''], ['Chicken Kadhai', ''], ['Goat Achari Curry', '']]],
                    ['week' => 4, 'dishes' => [['Chicken Kadhai', ''], ['Lamb Kadhai', ''], ['Chicken Curry', ''], ['Butter Chicken', ''], ['Shrimp Kadhai', ''], ['Chicken Achari Curry', ''], ['Lamb Bhuna Gosht', '']]],
                ],
                'mix' => [
                    ['week' => 1, 'dishes' => [['Paneer Butter Masala', ''], ['Butter Chicken', ''], ['Dal Makhani', ''], ['Chicken Kadhai', ''], ['Aloo Gobi', ''], ['Lamb Bhuna Gosht', ''], ['Shahi Paneer', '']]],
                    ['week' => 2, 'dishes' => [['Chana Masala', ''], ['Chicken Achari Curry', ''], ['Malai Kofta', ''], ['Butter Chicken', ''], ['Bhindi Masala', ''], ['Goat Achari Curry', ''], ['Kadhai Paneer', '']]],
                    ['week' => 3, 'dishes' => [['Matar Paneer', ''], ['Chicken Madras', ''], ['Punjabi Kadhi Pakora', ''], ['Lamb Kadhai', ''], ['Aloo Methi', ''], ['Butter Chicken', ''], ['Dal Makhani', '']]],
                    ['week' => 4, 'dishes' => [['Shahi Paneer', ''], ['Chicken Dhaniwal Korma', ''], ['Chana Masala', ''], ['Shrimp Kadhai', ''], ['Palak Paneer', ''], ['Lamb Achari Curry', ''], ['Butter Chicken', '']]],
                ],
            ],
            'deliveryPricing' => [
                'tier1MaxMiles' => 3,
                'tier1Rate' => 5.00,
                'tier2MaxMiles' => 5,
                'tier2Rate' => 8.00,
                'tier3MaxMiles' => 10,
                'tier3Rate' => 12.00,
                'tier4Rate' => 16.00,
                'taxRatePercent' => 6.25,
            ],
        ];
    }

    public static function get_config() {
        $defaults = self::get_defaults();
        $saved = get_option(TW_FM_OPTION_KEY, []);
        if (!is_array($saved) || empty($saved)) {
            return $defaults;
        }
        return array_replace_recursive($defaults, $saved);
    }

    public static function get_sync_settings() {
        $defaults = [
            'frontend_url' => 'https://tiffinwales.vercel.app',
            'revalidate_secret' => 'tw-frontend-sync-2026',
            'auto_sync' => true,
        ];
        $saved = get_option(TW_FM_SYNC_KEY, []);
        return is_array($saved) ? wp_parse_args($saved, $defaults) : $defaults;
    }

    public function register_admin_menu() {
        add_menu_page(
            'Tiffin Wales Frontend Editor',
            'Frontend Editor',
            'manage_options',
            'tw-frontend-manager',
            [$this, 'render_admin_page'],
            'dashicons-store',
            56
        );
    }

    public function enqueue_admin_assets($hook) {
        if ($hook !== 'toplevel_page_tw-frontend-manager') {
            return;
        }
        wp_enqueue_media();
        wp_enqueue_style('tw-fm-admin-css', plugin_dir_url(__FILE__) . 'assets/admin.css', [], TW_FM_VERSION);
        wp_enqueue_script('tw-fm-admin-js', plugin_dir_url(__FILE__) . 'assets/admin.js', ['jquery'], TW_FM_VERSION, true);
    }

    public function register_rest_routes() {
        register_rest_route('tiffinwales/v1', '/site-config', [
            'methods' => 'GET',
            'callback' => [$this, 'rest_get_site_config'],
            'permission_callback' => '__return_true',
        ]);
    }

    public function rest_get_site_config() {
        $config = self::get_config();
        $response = new WP_REST_Response($config, 200);
        $response->header('Cache-Control', 'no-cache, must-revalidate, max-age=0');
        return $response;
    }

    /**
     * Trigger Next.js on-demand revalidation so changes go live in 1-2 seconds.
     */
    private function trigger_live_sync() {
        $sync = self::get_sync_settings();
        $url = rtrim($sync['frontend_url'], '/') . '/api/revalidate';
        $res = wp_remote_post($url, [
            'timeout' => 8,
            'headers' => [
                'Content-Type' => 'application/json',
                'x-tw-revalidate-secret' => $sync['revalidate_secret'],
            ],
            'body' => wp_json_encode(['source' => 'wordpress-plugin']),
        ]);

        if (is_wp_error($res)) {
            return ['ok' => false, 'msg' => $res->get_error_message()];
        }
        $code = wp_remote_retrieve_response_code($res);
        return ['ok' => ($code >= 200 && $code < 300), 'msg' => 'HTTP ' . $code];
    }

    private function push_history($old_config) {
        $history = get_option(TW_FM_HISTORY_KEY, []);
        if (!is_array($history)) {
            $history = [];
        }
        array_unshift($history, [
            'saved_at' => current_time('mysql'),
            'user' => wp_get_current_user()->user_login,
            'config' => $old_config,
        ]);
        $history = array_slice($history, 0, 5);
        update_option(TW_FM_HISTORY_KEY, $history, false);
    }

    private function sanitize_url_or_path($val) {
        $val = trim((string) $val);
        if ($val === '') return '';
        if (strpos($val, '/') === 0) {
            return sanitize_text_field($val);
        }
        return esc_url_raw($val);
    }

    public function handle_save() {
        if (!current_user_can('manage_options')) {
            wp_die('Unauthorized');
        }
        check_admin_referer('tw_fm_save_action', 'tw_fm_nonce');

        $current = self::get_config();
        $this->push_history($current);

        $raw = isset($_POST['tw']) && is_array($_POST['tw']) ? wp_unslash($_POST['tw']) : [];
        $updated = $current;
        $updated['updatedAt'] = current_time('c');

        // 1. Branding & Footer
        if (isset($raw['branding']) && is_array($raw['branding'])) {
            $b = $raw['branding'];
            $updated['branding'] = [
                'brandName' => sanitize_text_field($b['brandName'] ?? $current['branding']['brandName']),
                'brandTagline' => sanitize_text_field($b['brandTagline'] ?? $current['branding']['brandTagline']),
                'logoUrl' => $this->sanitize_url_or_path($b['logoUrl'] ?? $current['branding']['logoUrl']),
                'whatsappNumber' => preg_replace('/[^0-9]/', '', $b['whatsappNumber'] ?? $current['branding']['whatsappNumber']),
                'ratingText' => sanitize_text_field($b['ratingText'] ?? $current['branding']['ratingText']),
                'instagramUrl' => esc_url_raw($b['instagramUrl'] ?? $current['branding']['instagramUrl']),
                'facebookUrl' => esc_url_raw($b['facebookUrl'] ?? $current['branding']['facebookUrl']),
                'copyrightText' => sanitize_text_field($b['copyrightText'] ?? $current['branding']['copyrightText']),
                'cambridgeBio' => sanitize_textarea_field($b['cambridgeBio'] ?? $current['branding']['cambridgeBio']),
                'chelmsfordBio' => sanitize_textarea_field($b['chelmsfordBio'] ?? $current['branding']['chelmsfordBio']),
                'openLocationGateOnHome' => !empty($b['openLocationGateOnHome']),
            ];
        }

        // 2. Locations
        if (isset($raw['locations']) && is_array($raw['locations'])) {
            $new_locs = [];
            foreach ($current['locations'] as $idx => $baseLoc) {
                $in = $raw['locations'][$idx] ?? [];
                $addr = sanitize_text_field($in['address'] ?? $baseLoc['address']);
                $city = sanitize_text_field($in['city'] ?? $baseLoc['city']);
                $state = sanitize_text_field($in['state'] ?? $baseLoc['state']);
                $zip = sanitize_text_field($in['zip'] ?? $baseLoc['zip']);
                $hl_lines = array_values(array_filter(array_map('trim', explode("\n", sanitize_textarea_field($in['highlights_text'] ?? implode("\n", $baseLoc['highlights']))))));
                $new_locs[] = [
                    'slug' => $baseLoc['slug'],
                    'enabled' => true,
                    'name' => sanitize_text_field($in['name'] ?? $baseLoc['name']),
                    'shortName' => sanitize_text_field($in['shortName'] ?? $baseLoc['shortName']),
                    'cuisine' => sanitize_text_field($in['cuisine'] ?? $baseLoc['cuisine']),
                    'tagline' => sanitize_textarea_field($in['tagline'] ?? $baseLoc['tagline']),
                    'address' => $addr,
                    'city' => $city,
                    'state' => $state,
                    'zip' => $zip,
                    'fullAddress' => trim("$addr, $city, $state $zip"),
                    'phone' => sanitize_text_field($in['phone'] ?? $baseLoc['phone']),
                    'hours' => sanitize_text_field($in['hours'] ?? $baseLoc['hours']),
                    'closedNote' => sanitize_text_field($in['closedNote'] ?? ''),
                    'badge' => sanitize_text_field($in['badge'] ?? $baseLoc['badge']),
                    'image' => $this->sanitize_url_or_path($in['image'] ?? $baseLoc['image']),
                    'highlights' => !empty($hl_lines) ? $hl_lines : $baseLoc['highlights'],
                ];
            }
            $updated['locations'] = $new_locs;
        }

        // 3. Hero Section
        if (isset($raw['hero']) && is_array($raw['hero'])) {
            foreach (['cambridge', 'chelmsford'] as $locSlug) {
                if (isset($raw['hero'][$locSlug]) && is_array($raw['hero'][$locSlug])) {
                    $h = $raw['hero'][$locSlug];
                    $base = $current['hero'][$locSlug];
                    $updated['hero'][$locSlug] = [
                        'titleLine1' => sanitize_text_field($h['titleLine1'] ?? $base['titleLine1']),
                        'titleHighlight' => sanitize_text_field($h['titleHighlight'] ?? $base['titleHighlight']),
                        'subtitle' => sanitize_textarea_field($h['subtitle'] ?? $base['subtitle']),
                        'primaryBtnText' => sanitize_text_field($h['primaryBtnText'] ?? $base['primaryBtnText']),
                        'primaryBtnLink' => $this->sanitize_url_or_path($h['primaryBtnLink'] ?? $base['primaryBtnLink']),
                        'secondaryBtnText' => sanitize_text_field($h['secondaryBtnText'] ?? $base['secondaryBtnText']),
                        'secondaryBtnLink' => $this->sanitize_url_or_path($h['secondaryBtnLink'] ?? $base['secondaryBtnLink']),
                        'heroImage' => $this->sanitize_url_or_path($h['heroImage'] ?? $base['heroImage']),
                    ];
                }
            }
        }

        // 4. Extra Delights
        if (isset($raw['extraDelights']) && is_array($raw['extraDelights'])) {
            foreach (['cambridge', 'chelmsford'] as $locSlug) {
                if (isset($raw['extraDelights'][$locSlug]) && is_array($raw['extraDelights'][$locSlug])) {
                    $cards = [];
                    foreach ($current['extraDelights'][$locSlug] as $i => $baseCard) {
                        $c = $raw['extraDelights'][$locSlug][$i] ?? [];
                        $cards[] = [
                            'id' => $baseCard['id'],
                            'title' => sanitize_text_field($c['title'] ?? $baseCard['title']),
                            'subtitle' => sanitize_textarea_field($c['subtitle'] ?? $baseCard['subtitle']),
                            'icon' => sanitize_text_field($c['icon'] ?? $baseCard['icon']),
                            'image' => $this->sanitize_url_or_path($c['image'] ?? $baseCard['image']),
                            'link' => $this->sanitize_url_or_path($c['link'] ?? $baseCard['link']),
                        ];
                    }
                    $updated['extraDelights'][$locSlug] = $cards;
                }
            }
        }

        // 5. Service Areas
        if (isset($raw['serviceAreas']) && is_array($raw['serviceAreas'])) {
            foreach (['cambridge', 'chelmsford'] as $locSlug) {
                if (isset($raw['serviceAreas'][$locSlug]) && is_array($raw['serviceAreas'][$locSlug])) {
                    $zones = [];
                    foreach ($current['serviceAreas'][$locSlug] as $i => $baseZone) {
                        $z = $raw['serviceAreas'][$locSlug][$i] ?? [];
                        $zones[] = [
                            'title' => sanitize_text_field($z['title'] ?? $baseZone['title']),
                            'badge' => sanitize_text_field($z['badge'] ?? $baseZone['badge']),
                            'neighborhoods' => sanitize_text_field($z['neighborhoods'] ?? $baseZone['neighborhoods']),
                            'zips' => sanitize_text_field($z['zips'] ?? $baseZone['zips']),
                        ];
                    }
                    $updated['serviceAreas'][$locSlug] = $zones;
                }
            }
        }

        // 6. Weekly Menu (Cambridge)
        if (isset($raw['weeklyMenu']) && is_array($raw['weeklyMenu'])) {
            foreach (['veg', 'nonveg', 'mix'] as $diet) {
                if (isset($raw['weeklyMenu'][$diet]) && is_array($raw['weeklyMenu'][$diet])) {
                    $weeks = [];
                    foreach ($current['weeklyMenu'][$diet] as $wIdx => $baseWeek) {
                        $dishes = [];
                        for ($dIdx = 0; $dIdx < 7; $dIdx++) {
                            $name = sanitize_text_field($raw['weeklyMenu'][$diet][$wIdx][$dIdx] ?? $baseWeek['dishes'][$dIdx][0]);
                            $img = $baseWeek['dishes'][$dIdx][1] ?? '';
                            $dishes[] = [$name !== '' ? $name : $baseWeek['dishes'][$dIdx][0], $img];
                        }
                        $weeks[] = ['week' => $wIdx + 1, 'dishes' => $dishes];
                    }
                    $updated['weeklyMenu'][$diet] = $weeks;
                }
            }
        }

        // 7. Delivery & Tax
        if (isset($raw['deliveryPricing']) && is_array($raw['deliveryPricing'])) {
            $dp = $raw['deliveryPricing'];
            $updated['deliveryPricing'] = [
                'tier1MaxMiles' => max(0.5, floatval($dp['tier1MaxMiles'] ?? 3)),
                'tier1Rate' => max(0, floatval($dp['tier1Rate'] ?? 5)),
                'tier2MaxMiles' => max(1, floatval($dp['tier2MaxMiles'] ?? 5)),
                'tier2Rate' => max(0, floatval($dp['tier2Rate'] ?? 8)),
                'tier3MaxMiles' => max(1, floatval($dp['tier3MaxMiles'] ?? 10)),
                'tier3Rate' => max(0, floatval($dp['tier3Rate'] ?? 12)),
                'tier4Rate' => max(0, floatval($dp['tier4Rate'] ?? 16)),
                'taxRatePercent' => max(0, min(25, floatval($dp['taxRatePercent'] ?? 6.25))),
            ];
        }

        // Sync settings
        if (isset($raw['sync']) && is_array($raw['sync'])) {
            update_option(TW_FM_SYNC_KEY, [
                'frontend_url' => esc_url_raw($raw['sync']['frontend_url'] ?? 'https://tiffinwales.vercel.app'),
                'revalidate_secret' => sanitize_text_field($raw['sync']['revalidate_secret'] ?? 'tw-frontend-sync-2026'),
                'auto_sync' => !empty($raw['sync']['auto_sync']),
            ]);
        }

        update_option(TW_FM_OPTION_KEY, $updated);

        $sync_settings = self::get_sync_settings();
        $sync_status = 'saved';
        if (!empty($sync_settings['auto_sync'])) {
            $res = $this->trigger_live_sync();
            $sync_status = $res['ok'] ? 'saved_synced' : 'saved_sync_warn';
        }

        $active_tab = sanitize_key($_POST['active_tab'] ?? 'locations');
        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=' . $sync_status . '&tab=' . $active_tab));
        exit;
    }

    public function handle_undo() {
        if (!current_user_can('manage_options')) wp_die('Unauthorized');
        check_admin_referer('tw_fm_undo_action', 'tw_fm_undo_nonce');

        $history = get_option(TW_FM_HISTORY_KEY, []);
        $idx = isset($_POST['history_index']) ? intval($_POST['history_index']) : 0;

        if (is_array($history) && isset($history[$idx]['config'])) {
            update_option(TW_FM_OPTION_KEY, $history[$idx]['config']);
            $this->trigger_live_sync();
            wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=restored'));
            exit;
        }
        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=no_history'));
        exit;
    }

    public function handle_reset() {
        if (!current_user_can('manage_options')) wp_die('Unauthorized');
        check_admin_referer('tw_fm_reset_action', 'tw_fm_reset_nonce');

        $this->push_history(self::get_config());
        delete_option(TW_FM_OPTION_KEY);
        $this->trigger_live_sync();

        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=reset_ok'));
        exit;
    }

    public function handle_manual_sync() {
        if (!current_user_can('manage_options')) wp_die('Unauthorized');
        check_admin_referer('tw_fm_sync_action', 'tw_fm_sync_nonce');

        $res = $this->trigger_live_sync();
        $code = $res['ok'] ? 'synced' : 'sync_failed';
        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=' . $code));
        exit;
    }

    private function render_image_field($name, $value, $label) {
        $preview = $value;
        if (strpos($preview, '/') === 0) {
            $sync = self::get_sync_settings();
            $preview = rtrim($sync['frontend_url'], '/') . $preview;
        }
        ?>
        <div class="tw-field">
            <label><?php echo esc_html($label); ?></label>
            <div class="tw-media-row">
                <img src="<?php echo esc_url($preview); ?>" class="tw-img-preview" alt="" onerror="this.style.opacity='0.25'" />
                <div class="tw-media-inputs">
                    <input type="text" name="<?php echo esc_attr($name); ?>" value="<?php echo esc_attr($value); ?>" class="tw-input tw-media-url" />
                    <button type="button" class="button tw-media-btn">📷 Choose Image from Media Library</button>
                </div>
            </div>
        </div>
        <?php
    }

    public function render_admin_page() {
        if (!current_user_can('manage_options')) return;

        $config = self::get_config();
        $sync = self::get_sync_settings();
        $history = get_option(TW_FM_HISTORY_KEY, []);
        $active_tab = sanitize_key($_GET['tab'] ?? 'locations');
        $msg = sanitize_key($_GET['tw_msg'] ?? '');
        $days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        ?>
        <div class="wrap tw-fm-wrap">
            <div class="tw-fm-header">
                <div>
                    <h1>🍱 Tiffin Wales — Safe Frontend Editor</h1>
                    <p>Edit your entire Next.js website safely without writing code. Every change is automatically backed up so you can Undo in 1 click.</p>
                </div>
                <div class="tw-fm-header-actions">
                    <a href="<?php echo esc_url($sync['frontend_url']); ?>" target="_blank" class="button button-secondary">🌐 View Live Site ↗</a>
                    <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" style="display:inline;">
                        <input type="hidden" name="action" value="tw_fm_sync" />
                        <?php wp_nonce_field('tw_fm_sync_action', 'tw_fm_sync_nonce'); ?>
                        <button type="submit" class="button button-primary">⚡ Sync Live Site Now</button>
                    </form>
                </div>
            </div>

            <?php if ($msg): ?>
                <div class="notice <?php echo in_array($msg, ['sync_failed', 'no_history']) ? 'notice-warning' : 'notice-success'; ?> is-dismissible">
                    <p>
                        <?php
                        $notices = [
                            'saved_synced' => '✅ Changes saved and synced to your live website immediately!',
                            'saved_sync_warn' => '✅ Changes saved in WordPress! Live site will auto-refresh within 60 seconds.',
                            'saved' => '✅ Changes saved successfully!',
                            'synced' => '⚡ Live website refreshed successfully!',
                            'sync_failed' => '⚠️ Could not reach live sync webhook right now (changes still auto-refresh every 60 seconds).',
                            'restored' => '↩️ Previous version restored and synced to your live website!',
                            'reset_ok' => '🔄 Factory defaults restored! (Your previous version was saved in Undo History.)',
                            'no_history' => 'No backup snapshot found to restore.',
                        ];
                        echo esc_html($notices[$msg] ?? 'Updated.');
                        ?>
                    </p>
                </div>
            <?php endif; ?>

            <div class="tw-fm-tabs" data-initial-tab="<?php echo esc_attr($active_tab); ?>">
                <button type="button" class="tw-tab active" data-tab="locations">📍 Locations</button>
                <button type="button" class="tw-tab" data-tab="hero">🏠 Hero Section</button>
                <button type="button" class="tw-tab" data-tab="weekly">📅 Weekly Menu</button>
                <button type="button" class="tw-tab" data-tab="extras">✨ Extra Delights</button>
                <button type="button" class="tw-tab" data-tab="areas">🗺️ Service Areas</button>
                <button type="button" class="tw-tab" data-tab="delivery">🚚 Delivery &amp; Tax</button>
                <button type="button" class="tw-tab" data-tab="branding">⚙️ Footer, Undo &amp; Sync</button>
            </div>

            <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" id="tw-fm-main-form">
                <input type="hidden" name="action" value="tw_fm_save" />
                <input type="hidden" name="active_tab" id="tw-active-tab-input" value="<?php echo esc_attr($active_tab); ?>" />
                <?php wp_nonce_field('tw_fm_save_action', 'tw_fm_nonce'); ?>

                <!-- TAB 1: LOCATIONS -->
                <div class="tw-tab-panel active" id="tab-locations">
                    <div class="tw-grid-2">
                        <?php foreach ($config['locations'] as $idx => $loc): ?>
                            <div class="tw-card">
                                <h2>📍 <?php echo esc_html($loc['name']); ?> <span class="tw-pill"><?php echo esc_html($loc['slug']); ?></span></h2>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Kitchen Name</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][name]" value="<?php echo esc_attr($loc['name']); ?>" class="tw-input" required />
                                    </div>
                                    <div class="tw-field">
                                        <label>Short Label (Header / Buttons)</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][shortName]" value="<?php echo esc_attr($loc['shortName']); ?>" class="tw-input" required />
                                    </div>
                                </div>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Top Badge</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][badge]" value="<?php echo esc_attr($loc['badge']); ?>" class="tw-input" />
                                    </div>
                                    <div class="tw-field">
                                        <label>Cuisine Type</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][cuisine]" value="<?php echo esc_attr($loc['cuisine']); ?>" class="tw-input" />
                                    </div>
                                </div>
                                <div class="tw-field">
                                    <label>Description / Tagline</label>
                                    <textarea name="tw[locations][<?php echo $idx; ?>][tagline]" rows="2" class="tw-input"><?php echo esc_textarea($loc['tagline']); ?></textarea>
                                </div>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Street Address</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][address]" value="<?php echo esc_attr($loc['address']); ?>" class="tw-input" required />
                                    </div>
                                    <div class="tw-field">
                                        <label>Phone Number</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][phone]" value="<?php echo esc_attr($loc['phone']); ?>" class="tw-input" required />
                                    </div>
                                </div>
                                <div class="tw-row-3">
                                    <div class="tw-field">
                                        <label>City</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][city]" value="<?php echo esc_attr($loc['city']); ?>" class="tw-input" required />
                                    </div>
                                    <div class="tw-field">
                                        <label>State</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][state]" value="<?php echo esc_attr($loc['state']); ?>" class="tw-input" required />
                                    </div>
                                    <div class="tw-field">
                                        <label>Zip Code</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][zip]" value="<?php echo esc_attr($loc['zip']); ?>" class="tw-input" required />
                                    </div>
                                </div>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Opening Hours</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][hours]" value="<?php echo esc_attr($loc['hours']); ?>" class="tw-input" />
                                    </div>
                                    <div class="tw-field">
                                        <label>Closed Day Note (Optional)</label>
                                        <input type="text" name="tw[locations][<?php echo $idx; ?>][closedNote]" value="<?php echo esc_attr($loc['closedNote'] ?? ''); ?>" placeholder="e.g. Closed Wednesdays" class="tw-input" />
                                    </div>
                                </div>
                                <?php $this->render_image_field("tw[locations][$idx][image]", $loc['image'], 'Kitchen Card Banner Image'); ?>
                                <div class="tw-field">
                                    <label>Highlights (1 bullet per line)</label>
                                    <textarea name="tw[locations][<?php echo $idx; ?>][highlights_text]" rows="3" class="tw-input"><?php echo esc_textarea(implode("\n", $loc['highlights'])); ?></textarea>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- TAB 2: HERO SECTION -->
                <div class="tw-tab-panel" id="tab-hero">
                    <div class="tw-grid-2">
                        <?php foreach (['cambridge' => 'Cambridge & Boston Hero', 'chelmsford' => 'Chelmsford, MA Hero'] as $slug => $heading):
                            $h = $config['hero'][$slug]; ?>
                            <div class="tw-card">
                                <h2>🏠 <?php echo esc_html($heading); ?></h2>
                                <div class="tw-field">
                                    <label>Headline Line 1</label>
                                    <input type="text" name="tw[hero][<?php echo $slug; ?>][titleLine1]" value="<?php echo esc_attr($h['titleLine1']); ?>" class="tw-input" required />
                                </div>
                                <div class="tw-field">
                                    <label>Highlighted Headline Line 2 (Orange)</label>
                                    <input type="text" name="tw[hero][<?php echo $slug; ?>][titleHighlight]" value="<?php echo esc_attr($h['titleHighlight']); ?>" class="tw-input" required />
                                </div>
                                <div class="tw-field">
                                    <label>Subtitle</label>
                                    <textarea name="tw[hero][<?php echo $slug; ?>][subtitle]" rows="2" class="tw-input"><?php echo esc_textarea($h['subtitle']); ?></textarea>
                                </div>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Primary Button Text</label>
                                        <input type="text" name="tw[hero][<?php echo $slug; ?>][primaryBtnText]" value="<?php echo esc_attr($h['primaryBtnText']); ?>" class="tw-input" />
                                    </div>
                                    <div class="tw-field">
                                        <label>Primary Button Link</label>
                                        <input type="text" name="tw[hero][<?php echo $slug; ?>][primaryBtnLink]" value="<?php echo esc_attr($h['primaryBtnLink']); ?>" class="tw-input" />
                                    </div>
                                </div>
                                <div class="tw-row-2">
                                    <div class="tw-field">
                                        <label>Secondary Button Text</label>
                                        <input type="text" name="tw[hero][<?php echo $slug; ?>][secondaryBtnText]" value="<?php echo esc_attr($h['secondaryBtnText']); ?>" class="tw-input" />
                                    </div>
                                    <div class="tw-field">
                                        <label>Secondary Button Link</label>
                                        <input type="text" name="tw[hero][<?php echo $slug; ?>][secondaryBtnLink]" value="<?php echo esc_attr($h['secondaryBtnLink']); ?>" class="tw-input" />
                                    </div>
                                </div>
                                <?php $this->render_image_field("tw[hero][$slug][heroImage]", $h['heroImage'], 'Hero Food Banner Image'); ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- TAB 3: WEEKLY MENU (CAMBRIDGE) -->
                <div class="tw-tab-panel" id="tab-weekly">
                    <div class="tw-card">
                        <h2>📅 Cambridge 4-Week Daily Menu Rotation</h2>
                        <p class="tw-help">Shown only for Cambridge &amp; Boston (automatically hidden on Chelmsford, MA). Edit any day's dish name safely below.</p>
                        <?php foreach (['veg' => '🥦 Veg Menu', 'nonveg' => '🍗 Non-Veg Menu', 'mix' => '🍽️ Veg & Non-Veg Mix'] as $dietKey => $dietTitle): ?>
                            <h3 class="tw-subhead"><?php echo esc_html($dietTitle); ?></h3>
                            <div class="tw-grid-4">
                                <?php foreach ($config['weeklyMenu'][$dietKey] as $wIdx => $weekObj): ?>
                                    <div class="tw-week-box">
                                        <strong>Week <?php echo intval($weekObj['week']); ?></strong>
                                        <?php for ($dIdx = 0; $dIdx < 7; $dIdx++):
                                            $dishName = $weekObj['dishes'][$dIdx][0] ?? ''; ?>
                                            <div class="tw-day-row">
                                                <span><?php echo esc_html($days[$dIdx]); ?></span>
                                                <input type="text" name="tw[weeklyMenu][<?php echo $dietKey; ?>][<?php echo $wIdx; ?>][<?php echo $dIdx; ?>]" value="<?php echo esc_attr($dishName); ?>" class="tw-input tw-input-sm" />
                                            </div>
                                        <?php endfor; ?>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- TAB 4: EXTRA DELIGHTS -->
                <div class="tw-tab-panel" id="tab-extras">
                    <?php foreach (['cambridge' => 'Cambridge Extra Delights (5 Cards)', 'chelmsford' => 'Chelmsford Street Food & Add-Ons (5 Cards)'] as $slug => $heading): ?>
                        <div class="tw-card" style="margin-bottom:20px;">
                            <h2>✨ <?php echo esc_html($heading); ?></h2>
                            <div class="tw-grid-2">
                                <?php foreach ($config['extraDelights'][$slug] as $i => $card): ?>
                                    <div class="tw-subcard">
                                        <div class="tw-row-2">
                                            <div class="tw-field">
                                                <label>Card Title</label>
                                                <input type="text" name="tw[extraDelights][<?php echo $slug; ?>][<?php echo $i; ?>][title]" value="<?php echo esc_attr($card['title']); ?>" class="tw-input" />
                                            </div>
                                            <div class="tw-field">
                                                <label>Icon Emoji</label>
                                                <input type="text" name="tw[extraDelights][<?php echo $slug; ?>][<?php echo $i; ?>][icon]" value="<?php echo esc_attr($card['icon']); ?>" class="tw-input" />
                                            </div>
                                        </div>
                                        <div class="tw-field">
                                            <label>Subtitle</label>
                                            <input type="text" name="tw[extraDelights][<?php echo $slug; ?>][<?php echo $i; ?>][subtitle]" value="<?php echo esc_attr($card['subtitle']); ?>" class="tw-input" />
                                        </div>
                                        <div class="tw-field">
                                            <label>Link Path</label>
                                            <input type="text" name="tw[extraDelights][<?php echo $slug; ?>][<?php echo $i; ?>][link]" value="<?php echo esc_attr($card['link']); ?>" class="tw-input" />
                                        </div>
                                        <?php $this->render_image_field("tw[extraDelights][$slug][$i][image]", $card['image'], 'Card Image'); ?>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>

                <!-- TAB 5: SERVICE AREAS -->
                <div class="tw-tab-panel" id="tab-areas">
                    <?php foreach (['cambridge' => 'Cambridge & Boston Service Zones', 'chelmsford' => 'Chelmsford, MA Service Zones'] as $slug => $heading): ?>
                        <div class="tw-card" style="margin-bottom:20px;">
                            <h2>🗺️ <?php echo esc_html($heading); ?></h2>
                            <div class="tw-grid-2">
                                <?php foreach ($config['serviceAreas'][$slug] as $i => $zone): ?>
                                    <div class="tw-subcard">
                                        <div class="tw-row-2">
                                            <div class="tw-field">
                                                <label>Zone Title</label>
                                                <input type="text" name="tw[serviceAreas][<?php echo $slug; ?>][<?php echo $i; ?>][title]" value="<?php echo esc_attr($zone['title']); ?>" class="tw-input" />
                                            </div>
                                            <div class="tw-field">
                                                <label>Badge Label</label>
                                                <input type="text" name="tw[serviceAreas][<?php echo $slug; ?>][<?php echo $i; ?>][badge]" value="<?php echo esc_attr($zone['badge']); ?>" class="tw-input" />
                                            </div>
                                        </div>
                                        <div class="tw-field">
                                            <label>Neighborhoods</label>
                                            <input type="text" name="tw[serviceAreas][<?php echo $slug; ?>][<?php echo $i; ?>][neighborhoods]" value="<?php echo esc_attr($zone['neighborhoods']); ?>" class="tw-input" />
                                        </div>
                                        <div class="tw-field">
                                            <label>Zip Codes</label>
                                            <input type="text" name="tw[serviceAreas][<?php echo $slug; ?>][<?php echo $i; ?>][zips]" value="<?php echo esc_attr($zone['zips']); ?>" class="tw-input" />
                                        </div>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>

                <!-- TAB 6: DELIVERY & TAX -->
                <div class="tw-tab-panel" id="tab-delivery">
                    <div class="tw-card">
                        <h2>🚚 Distance-Based Delivery Fees &amp; Meals Tax</h2>
                        <div class="tw-row-2">
                            <div class="tw-field">
                                <label>Tier 1 Max Miles (e.g. 3)</label>
                                <input type="number" step="0.5" min="0.5" name="tw[deliveryPricing][tier1MaxMiles]" value="<?php echo esc_attr($config['deliveryPricing']['tier1MaxMiles']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Tier 1 Delivery Fee ($)</label>
                                <input type="number" step="0.01" min="0" name="tw[deliveryPricing][tier1Rate]" value="<?php echo esc_attr($config['deliveryPricing']['tier1Rate']); ?>" class="tw-input" />
                            </div>
                        </div>
                        <div class="tw-row-2">
                            <div class="tw-field">
                                <label>Tier 2 Max Miles (e.g. 5)</label>
                                <input type="number" step="0.5" min="1" name="tw[deliveryPricing][tier2MaxMiles]" value="<?php echo esc_attr($config['deliveryPricing']['tier2MaxMiles']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Tier 2 Delivery Fee ($)</label>
                                <input type="number" step="0.01" min="0" name="tw[deliveryPricing][tier2Rate]" value="<?php echo esc_attr($config['deliveryPricing']['tier2Rate']); ?>" class="tw-input" />
                            </div>
                        </div>
                        <div class="tw-row-2">
                            <div class="tw-field">
                                <label>Tier 3 Max Miles (e.g. 10)</label>
                                <input type="number" step="0.5" min="1" name="tw[deliveryPricing][tier3MaxMiles]" value="<?php echo esc_attr($config['deliveryPricing']['tier3MaxMiles']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Tier 3 Delivery Fee ($)</label>
                                <input type="number" step="0.01" min="0" name="tw[deliveryPricing][tier3Rate]" value="<?php echo esc_attr($config['deliveryPricing']['tier3Rate']); ?>" class="tw-input" />
                            </div>
                        </div>
                        <div class="tw-row-2">
                            <div class="tw-field">
                                <label>Extended Zone Fee ($)</label>
                                <input type="number" step="0.01" min="0" name="tw[deliveryPricing][tier4Rate]" value="<?php echo esc_attr($config['deliveryPricing']['tier4Rate']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>MA Meals Tax Rate (%)</label>
                                <input type="number" step="0.01" min="0" max="25" name="tw[deliveryPricing][taxRatePercent]" value="<?php echo esc_attr($config['deliveryPricing']['taxRatePercent']); ?>" class="tw-input" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- TAB 7: BRANDING, FOOTER & SYNC -->
                <div class="tw-tab-panel" id="tab-branding">
                    <div class="tw-grid-2">
                        <div class="tw-card">
                            <h2>🎨 Brand &amp; Footer Settings</h2>
                            <div class="tw-row-2">
                                <div class="tw-field">
                                    <label>Brand Name</label>
                                    <input type="text" name="tw[branding][brandName]" value="<?php echo esc_attr($config['branding']['brandName']); ?>" class="tw-input" />
                                </div>
                                <div class="tw-field">
                                    <label>Footer Tagline</label>
                                    <input type="text" name="tw[branding][brandTagline]" value="<?php echo esc_attr($config['branding']['brandTagline']); ?>" class="tw-input" />
                                </div>
                            </div>
                            <div class="tw-row-2">
                                <div class="tw-field">
                                    <label>WhatsApp Number (digits only)</label>
                                    <input type="text" name="tw[branding][whatsappNumber]" value="<?php echo esc_attr($config['branding']['whatsappNumber']); ?>" class="tw-input" />
                                </div>
                                <div class="tw-field">
                                    <label>Rating Badge Text</label>
                                    <input type="text" name="tw[branding][ratingText]" value="<?php echo esc_attr($config['branding']['ratingText']); ?>" class="tw-input" />
                                </div>
                            </div>
                            <div class="tw-row-2">
                                <div class="tw-field">
                                    <label>Instagram URL</label>
                                    <input type="url" name="tw[branding][instagramUrl]" value="<?php echo esc_attr($config['branding']['instagramUrl']); ?>" class="tw-input" />
                                </div>
                                <div class="tw-field">
                                    <label>Facebook URL</label>
                                    <input type="url" name="tw[branding][facebookUrl]" value="<?php echo esc_attr($config['branding']['facebookUrl']); ?>" class="tw-input" />
                                </div>
                            </div>
                            <div class="tw-field">
                                <label>Cambridge Footer Bio</label>
                                <textarea name="tw[branding][cambridgeBio]" rows="2" class="tw-input"><?php echo esc_textarea($config['branding']['cambridgeBio']); ?></textarea>
                            </div>
                            <div class="tw-field">
                                <label>Chelmsford Footer Bio</label>
                                <textarea name="tw[branding][chelmsfordBio]" rows="2" class="tw-input"><?php echo esc_textarea($config['branding']['chelmsfordBio']); ?></textarea>
                            </div>
                            <div class="tw-field">
                                <label>Copyright Text</label>
                                <input type="text" name="tw[branding][copyrightText]" value="<?php echo esc_attr($config['branding']['copyrightText']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>
                                    <input type="checkbox" name="tw[branding][openLocationGateOnHome]" value="1" <?php checked(!empty($config['branding']['openLocationGateOnHome'])); ?> />
                                    Always ask visitor to select location when opening base URL
                                </label>
                            </div>
                        </div>

                        <div class="tw-card">
                            <h2>⚡ Live Next.js Sync &amp; API Info</h2>
                            <div class="tw-field">
                                <label>Live Next.js Website URL</label>
                                <input type="url" name="tw[sync][frontend_url]" value="<?php echo esc_attr($sync['frontend_url']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Revalidation Sync Secret</label>
                                <input type="text" name="tw[sync][revalidate_secret]" value="<?php echo esc_attr($sync['revalidate_secret']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>
                                    <input type="checkbox" name="tw[sync][auto_sync]" value="1" <?php checked(!empty($sync['auto_sync'])); ?> />
                                    Auto-sync live website immediately whenever I click Save
                                </label>
                            </div>
                            <div class="tw-info-box">
                                <strong>Live Config Endpoint:</strong><br />
                                <code><?php echo esc_html(rest_url('tiffinwales/v1/site-config')); ?></code>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Sticky Save Bar -->
                <div class="tw-save-bar">
                    <button type="submit" class="button button-primary button-hero">💾 Save &amp; Publish to Live Website</button>
                    <span class="tw-save-note">100% Safe: Previous version is automatically backed up before every save.</span>
                </div>
            </form>

            <!-- Safety Undo History & Reset Section -->
            <div class="tw-card tw-safety-card">
                <h2>🛡️ Safety Net — Undo History &amp; Factory Reset</h2>
                <div class="tw-grid-2">
                    <div>
                        <h3>Recent Backups (1-Click Undo)</h3>
                        <?php if (empty($history)): ?>
                            <p class="tw-help">No previous saves yet. After your first edit, up to 5 restore points will appear here.</p>
                        <?php else: ?>
                            <ul class="tw-history-list">
                                <?php foreach ($history as $hIdx => $snap): ?>
                                    <li>
                                        <span><strong><?php echo esc_html($snap['saved_at']); ?></strong> by <?php echo esc_html($snap['user']); ?></span>
                                        <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" style="display:inline;">
                                            <input type="hidden" name="action" value="tw_fm_undo" />
                                            <input type="hidden" name="history_index" value="<?php echo intval($hIdx); ?>" />
                                            <?php wp_nonce_field('tw_fm_undo_action', 'tw_fm_undo_nonce'); ?>
                                            <button type="submit" class="button button-small" onclick="return confirm('Restore this previous version?');">↩️ Restore</button>
                                        </form>
                                    </li>
                                <?php endforeach; ?>
                            </ul>
                        <?php endif; ?>
                    </div>
                    <div>
                        <h3>Factory Reset</h3>
                        <p class="tw-help">Reset all frontend sections back to the original verified Tiffin Wales design. Your current version will still be backed up in Undo History.</p>
                        <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
                            <input type="hidden" name="action" value="tw_fm_reset" />
                            <?php wp_nonce_field('tw_fm_reset_action', 'tw_fm_reset_nonce'); ?>
                            <button type="submit" class="button tw-danger-btn" onclick="return confirm('Reset all frontend settings back to original defaults?');">🔄 Reset to Factory Defaults</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <?php
    }
}

new TiffinWales_Frontend_Manager();
