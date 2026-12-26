<?php
/**
 * Plugin Name: Tiffin Wales Frontend Manager
 * Plugin URI: https://tiffinwales.com
 * Description: Store-by-store visual editor for the Tiffin Wales Next.js website (Cambridge & Boston, Chelmsford MA, Global Settings) PLUS automatic WooCommerce Multi-Location Order Tracking (Orders table column, kitchen filter, order emails, and admin banner).
 * Version: 1.1.0
 * Author: Tiffin Wales
 * License: GPL v2 or later
 */

if (!defined('ABSPATH')) {
    exit;
}

define('TW_FM_VERSION', '1.1.0');
define('TW_FM_OPTION_KEY', 'tw_frontend_site_config');
define('TW_FM_HISTORY_KEY', 'tw_frontend_site_config_history');
define('TW_FM_SYNC_KEY', 'tw_frontend_sync_settings');

class TiffinWales_Frontend_Manager {

    public function __construct() {
        // Admin UI & Form Actions
        add_action('admin_menu', [$this, 'register_admin_menu']);
        add_action('admin_enqueue_scripts', [$this, 'enqueue_admin_assets']);
        add_action('admin_post_tw_fm_save', [$this, 'handle_save']);
        add_action('admin_post_tw_fm_undo', [$this, 'handle_undo']);
        add_action('admin_post_tw_fm_reset', [$this, 'handle_reset']);
        add_action('admin_post_tw_fm_sync', [$this, 'handle_manual_sync']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);

        // ============================================================
        // WOOCOMMERCE MULTI-LOCATION ORDER TRACKING (Classic + HPOS)
        // ============================================================
        // 1. Orders List Column (Classic CPT)
        add_filter('manage_edit-shop_order_columns', [$this, 'add_order_kitchen_column'], 20);
        add_action('manage_shop_order_posts_custom_column', [$this, 'render_order_kitchen_column_classic'], 20, 2);
        // 1b. Orders List Column (HPOS / wc-orders)
        add_filter('manage_woocommerce_page_wc-orders_columns', [$this, 'add_order_kitchen_column'], 20);
        add_action('manage_woocommerce_page_wc-orders_custom_column', [$this, 'render_order_kitchen_column_hpos'], 20, 2);

        // 2. Orders List Filter Dropdown (Classic CPT)
        add_action('restrict_manage_posts', [$this, 'render_order_kitchen_filter_classic'], 20);
        add_action('pre_get_posts', [$this, 'apply_order_kitchen_filter_classic'], 20);
        // 2b. Orders List Filter Dropdown (HPOS / wc-orders)
        add_action('woocommerce_order_list_table_restrict_manage_orders', [$this, 'render_order_kitchen_filter_hpos'], 20);
        add_filter('woocommerce_order_list_table_prepare_items_query_args', [$this, 'apply_order_kitchen_filter_hpos'], 20);

        // 3. Admin Order Edit Page Banner + Manual Override Save
        add_action('woocommerce_admin_order_data_after_order_details', [$this, 'render_admin_order_kitchen_box'], 10, 1);
        add_action('woocommerce_process_shop_order_meta', [$this, 'save_admin_order_kitchen_meta'], 20, 2);

        // 4. WooCommerce Order Emails + Subject Prefix + Customer Thank You Page
        add_filter('woocommerce_email_subject_new_order', [$this, 'prefix_new_order_email_subject'], 20, 2);
        add_action('woocommerce_email_before_order_table', [$this, 'render_email_kitchen_banner'], 5, 4);
        add_action('woocommerce_thankyou', [$this, 'render_thankyou_kitchen_banner'], 5, 1);

        // 5. Auto-tag orders created directly on WordPress checkout too
        add_action('woocommerce_checkout_create_order', [$this, 'auto_tag_direct_wc_order'], 20, 1);

        // 6. Lightweight CSS for WooCommerce Orders admin screen
        add_action('admin_head', [$this, 'render_wc_orders_inline_css']);
    }

    // =========================================================================
    // WOOCOMMERCE ORDER LOCATION HELPERS & HOOKS
    // =========================================================================

    /**
     * Reliably detect which kitchen an order belongs to (works for Next.js orders,
     * direct WordPress orders, and older historical orders).
     */
    public static function detect_order_kitchen($order) {
        if (is_numeric($order) && function_exists('wc_get_order')) {
            $order = wc_get_order($order);
        }
        if (!$order || !is_object($order)) {
            return [
                'slug' => 'cambridge',
                'name' => 'Cambridge & Boston',
                'address' => '1001 Massachusetts Ave, Cambridge, MA 02138',
                'mode' => '',
                'distance' => '',
            ];
        }

        $slug = strtolower(trim((string) $order->get_meta('_tw_kitchen_slug')));
        $name = trim((string) $order->get_meta('_tw_kitchen_name'));
        $address = trim((string) $order->get_meta('_tw_kitchen_address'));
        $mode = trim((string) $order->get_meta('_tw_delivery_mode'));
        $distance = trim((string) $order->get_meta('_tw_distance_miles'));

        // Fallback 1: Inspect line items (meta, product slug, or product category)
        if ($slug !== 'cambridge' && $slug !== 'chelmsford') {
            foreach ($order->get_items() as $item) {
                $item_kitchen = strtolower((string) $item->get_meta('Kitchen Location'));
                if (strpos($item_kitchen, 'chelmsford') !== false) {
                    $slug = 'chelmsford';
                    break;
                }
                if (strpos($item_kitchen, 'cambridge') !== false) {
                    $slug = 'cambridge';
                    break;
                }
                $product_id = method_exists($item, 'get_product_id') ? $item->get_product_id() : 0;
                if ($product_id) {
                    $post_slug = get_post_field('post_name', $product_id);
                    if (is_string($post_slug) && strpos($post_slug, 'jb-') === 0) {
                        $slug = 'chelmsford';
                        break;
                    }
                    if (function_exists('has_term')) {
                        if (has_term('location-chelmsford', 'product_cat', $product_id)) {
                            $slug = 'chelmsford';
                            break;
                        }
                        if (has_term('location-cambridge', 'product_cat', $product_id)) {
                            $slug = 'cambridge';
                            break;
                        }
                    }
                }
            }
        }

        // Fallback 2: Customer note or shipping method title
        if ($slug !== 'cambridge' && $slug !== 'chelmsford') {
            $note = strtolower((string) $order->get_customer_note());
            $ship_title = strtolower((string) $order->get_shipping_method());
            if (strpos($note, 'chelmsford') !== false || strpos($ship_title, 'chelmsford') !== false || strpos($note, 'drum hill') !== false) {
                $slug = 'chelmsford';
            } else {
                $slug = 'cambridge';
            }
        }

        // Resolve canonical name & address from saved plugin config
        $config = self::get_config();
        $loc_match = null;
        foreach ($config['locations'] as $loc) {
            if (($loc['slug'] ?? '') === $slug) {
                $loc_match = $loc;
                break;
            }
        }

        if ($name === '') {
            $name = $loc_match ? $loc_match['name'] : ($slug === 'chelmsford' ? 'Chelmsford, MA' : 'Cambridge & Boston');
        }
        if ($address === '') {
            $address = $loc_match ? $loc_match['fullAddress'] : ($slug === 'chelmsford' ? '90 Drum Hill Rd, Chelmsford, MA 01824' : '1001 Massachusetts Ave, Cambridge, MA 02138');
        }
        if ($mode === '') {
            $ship_title = strtolower((string) $order->get_shipping_method());
            if (strpos($ship_title, 'pick-up') !== false || strpos($ship_title, 'pickup') !== false) {
                $mode = 'pickup';
            } elseif ($ship_title !== '') {
                $mode = 'delivery';
            }
        }

        return [
            'slug' => $slug,
            'name' => $name,
            'address' => $address,
            'mode' => $mode,
            'distance' => $distance,
        ];
    }

    public function auto_tag_direct_wc_order($order) {
        if (!$order || !is_object($order)) return;
        if ($order->get_meta('_tw_kitchen_slug')) return;
        $info = self::detect_order_kitchen($order);
        $order->update_meta_data('_tw_kitchen_slug', $info['slug']);
        $order->update_meta_data('_tw_kitchen_name', $info['name']);
        $order->update_meta_data('_tw_kitchen_address', $info['address']);
    }

    public function add_order_kitchen_column($columns) {
        $new_cols = [];
        $inserted = false;
        foreach ($columns as $key => $label) {
            $new_cols[$key] = $label;
            if ($key === 'order_number') {
                $new_cols['tw_kitchen_location'] = '📍 Kitchen Location';
                $inserted = true;
            }
        }
        if (!$inserted) {
            $new_cols['tw_kitchen_location'] = '📍 Kitchen Location';
        }
        return $new_cols;
    }

    private function output_kitchen_badge_html($order) {
        $info = self::detect_order_kitchen($order);
        $is_chelmsford = ($info['slug'] === 'chelmsford');
        $badge_class = $is_chelmsford ? 'tw-ord-badge tw-ord-chelmsford' : 'tw-ord-badge tw-ord-cambridge';
        $mode_label = '';
        if ($info['mode'] === 'pickup') {
            $mode_label = '🏪 Pickup';
        } elseif ($info['mode'] === 'delivery') {
            $mode_label = '🚚 Delivery' . ($info['distance'] !== '' ? ' (' . esc_html($info['distance']) . ' mi)' : '');
        }
        echo '<span class="' . esc_attr($badge_class) . '">';
        echo '<span class="tw-ord-dot"></span>';
        echo esc_html($info['name']);
        echo '</span>';
        if ($mode_label !== '') {
            echo '<div class="tw-ord-mode">' . esc_html($mode_label) . '</div>';
        }
    }

    public function render_order_kitchen_column_classic($column, $post_id) {
        if ($column !== 'tw_kitchen_location') return;
        $this->output_kitchen_badge_html($post_id);
    }

    public function render_order_kitchen_column_hpos($column, $order) {
        if ($column !== 'tw_kitchen_location') return;
        $this->output_kitchen_badge_html($order);
    }

    private function output_kitchen_filter_dropdown() {
        $selected = isset($_GET['tw_kitchen_filter']) ? sanitize_key($_GET['tw_kitchen_filter']) : '';
        ?>
        <select name="tw_kitchen_filter" id="tw_kitchen_filter" style="margin-right:6px;">
            <option value="">All Kitchen Locations</option>
            <option value="cambridge" <?php selected($selected, 'cambridge'); ?>>🟠 Cambridge &amp; Boston</option>
            <option value="chelmsford" <?php selected($selected, 'chelmsford'); ?>>🟢 Chelmsford, MA (Pure Veg)</option>
        </select>
        <?php
    }

    public function render_order_kitchen_filter_classic($post_type) {
        if ($post_type !== 'shop_order') return;
        $this->output_kitchen_filter_dropdown();
    }

    public function render_order_kitchen_filter_hpos($order_type) {
        if ($order_type !== 'shop_order') return;
        $this->output_kitchen_filter_dropdown();
    }

    public function apply_order_kitchen_filter_classic($query) {
        if (!is_admin() || !$query->is_main_query()) return;
        if ($query->get('post_type') !== 'shop_order') return;
        $filter = isset($_GET['tw_kitchen_filter']) ? sanitize_key($_GET['tw_kitchen_filter']) : '';
        if ($filter !== 'cambridge' && $filter !== 'chelmsford') return;

        $meta_query = (array) $query->get('meta_query');
        if ($filter === 'chelmsford') {
            $meta_query[] = [
                'key' => '_tw_kitchen_slug',
                'value' => 'chelmsford',
                'compare' => '=',
            ];
        } else {
            $meta_query[] = [
                'relation' => 'OR',
                [
                    'key' => '_tw_kitchen_slug',
                    'value' => 'cambridge',
                    'compare' => '=',
                ],
                [
                    'key' => '_tw_kitchen_slug',
                    'compare' => 'NOT EXISTS',
                ],
            ];
        }
        $query->set('meta_query', $meta_query);
    }

    public function apply_order_kitchen_filter_hpos($args) {
        $filter = isset($_GET['tw_kitchen_filter']) ? sanitize_key($_GET['tw_kitchen_filter']) : '';
        if ($filter !== 'cambridge' && $filter !== 'chelmsford') return $args;

        if (!isset($args['meta_query']) || !is_array($args['meta_query'])) {
            $args['meta_query'] = [];
        }
        if ($filter === 'chelmsford') {
            $args['meta_query'][] = [
                'key' => '_tw_kitchen_slug',
                'value' => 'chelmsford',
                'compare' => '=',
            ];
        } else {
            $args['meta_query'][] = [
                'relation' => 'OR',
                [
                    'key' => '_tw_kitchen_slug',
                    'value' => 'cambridge',
                    'compare' => '=',
                ],
                [
                    'key' => '_tw_kitchen_slug',
                    'compare' => 'NOT EXISTS',
                ],
            ];
        }
        return $args;
    }

    public function render_admin_order_kitchen_box($order) {
        $info = self::detect_order_kitchen($order);
        $is_chelmsford = ($info['slug'] === 'chelmsford');
        $bg = $is_chelmsford ? '#ecfdf5' : '#fff7ed';
        $border = $is_chelmsford ? '#10b981' : '#ff6413';
        $color = $is_chelmsford ? '#065f46' : '#9a3412';
        ?>
        <div class="form-field form-field-wide" style="margin-top:16px;padding:14px 16px;border-radius:10px;background:<?php echo esc_attr($bg); ?>;border:2px solid <?php echo esc_attr($border); ?>;">
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.6px;color:<?php echo esc_attr($color); ?>;margin-bottom:4px;">
                📍 Order Kitchen Location
            </div>
            <div style="font-size:16px;font-weight:900;color:#111827;margin-bottom:4px;">
                <?php echo esc_html($info['name']); ?>
            </div>
            <div style="font-size:12.5px;color:#374151;margin-bottom:8px;">
                <?php echo esc_html($info['address']); ?>
                <?php if ($info['mode'] === 'pickup'): ?>
                    &nbsp;•&nbsp;<strong>Store Pick-up (FREE)</strong>
                <?php elseif ($info['mode'] === 'delivery'): ?>
                    &nbsp;•&nbsp;<strong>Doorstep Delivery<?php echo $info['distance'] !== '' ? ' (' . esc_html($info['distance']) . ' mi)' : ''; ?></strong>
                <?php endif; ?>
            </div>
            <label for="tw_order_kitchen_override" style="font-size:11.5px;font-weight:700;color:#4b5563;display:block;margin-bottom:4px;">
                Change Kitchen Assignment (optional):
            </label>
            <select name="tw_order_kitchen_override" id="tw_order_kitchen_override" style="width:100%;max-width:260px;">
                <option value="cambridge" <?php selected($info['slug'], 'cambridge'); ?>>Cambridge &amp; Boston (1001 Massachusetts Ave)</option>
                <option value="chelmsford" <?php selected($info['slug'], 'chelmsford'); ?>>Chelmsford, MA (90 Drum Hill Rd)</option>
            </select>
        </div>
        <?php
    }

    public function save_admin_order_kitchen_meta($order_id, $order = null) {
        if (!isset($_POST['tw_order_kitchen_override'])) return;
        $slug = sanitize_key($_POST['tw_order_kitchen_override']);
        if ($slug !== 'cambridge' && $slug !== 'chelmsford') return;

        if (!$order && function_exists('wc_get_order')) {
            $order = wc_get_order($order_id);
        }
        if (!$order || !is_object($order)) return;

        $config = self::get_config();
        $name = $slug === 'chelmsford' ? 'Chelmsford, MA' : 'Cambridge & Boston';
        $address = $slug === 'chelmsford' ? '90 Drum Hill Rd, Chelmsford, MA 01824' : '1001 Massachusetts Ave, Cambridge, MA 02138';
        foreach ($config['locations'] as $loc) {
            if (($loc['slug'] ?? '') === $slug) {
                $name = $loc['name'];
                $address = $loc['fullAddress'];
                break;
            }
        }

        $order->update_meta_data('_tw_kitchen_slug', $slug);
        $order->update_meta_data('_tw_kitchen_name', $name);
        $order->update_meta_data('_tw_kitchen_address', $address);
        $order->save();
    }

    public function prefix_new_order_email_subject($subject, $order) {
        if (!$order || !is_object($order)) return $subject;
        $info = self::detect_order_kitchen($order);
        $tag = '[' . $info['name'] . ']';
        if (strpos($subject, $tag) === false) {
            return $tag . ' ' . $subject;
        }
        return $subject;
    }

    public function render_email_kitchen_banner($order, $sent_to_admin, $plain_text, $email) {
        if (!$order || !is_object($order)) return;
        $info = self::detect_order_kitchen($order);
        $mode_text = $info['mode'] === 'pickup'
            ? 'Store Pick-up (FREE)'
            : ($info['mode'] === 'delivery' ? 'Doorstep Delivery' . ($info['distance'] !== '' ? ' (' . $info['distance'] . ' mi)' : '') : '');

        if ($plain_text) {
            echo "\n========================================\n";
            echo "KITCHEN LOCATION: " . strtoupper($info['name']) . "\n";
            echo "Kitchen Address: " . $info['address'] . "\n";
            if ($mode_text !== '') {
                echo "Fulfillment: " . $mode_text . "\n";
            }
            echo "========================================\n\n";
            return;
        }

        $is_chelmsford = ($info['slug'] === 'chelmsford');
        $bg = $is_chelmsford ? '#ecfdf5' : '#fff7ed';
        $border = $is_chelmsford ? '#10b981' : '#ff6413';
        $accent = $is_chelmsford ? '#065f46' : '#c2410c';
        ?>
        <div style="margin:0 0 20px 0;padding:14px 18px;border-radius:10px;background:<?php echo esc_attr($bg); ?>;border:2px solid <?php echo esc_attr($border); ?>;font-family:Arial,sans-serif;">
            <div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:0.8px;color:<?php echo esc_attr($accent); ?>;margin-bottom:4px;">
                📍 KITCHEN LOCATION
            </div>
            <div style="font-size:18px;font-weight:bold;color:#111827;margin-bottom:4px;">
                <?php echo esc_html($info['name']); ?>
            </div>
            <div style="font-size:13px;color:#374151;">
                <?php echo esc_html($info['address']); ?>
                <?php if ($mode_text !== ''): ?>
                    &nbsp;|&nbsp;<strong><?php echo esc_html($mode_text); ?></strong>
                <?php endif; ?>
            </div>
        </div>
        <?php
    }

    public function render_thankyou_kitchen_banner($order_id) {
        if (!$order_id || !function_exists('wc_get_order')) return;
        $order = wc_get_order($order_id);
        if (!$order) return;
        $info = self::detect_order_kitchen($order);
        $is_chelmsford = ($info['slug'] === 'chelmsford');
        $bg = $is_chelmsford ? '#ecfdf5' : '#fff7ed';
        $border = $is_chelmsford ? '#10b981' : '#ff6413';
        $accent = $is_chelmsford ? '#065f46' : '#c2410c';
        ?>
        <div style="margin:0 0 20px 0;padding:16px 20px;border-radius:12px;background:<?php echo esc_attr($bg); ?>;border:2px solid <?php echo esc_attr($border); ?>;">
            <strong style="display:block;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:<?php echo esc_attr($accent); ?>;">
                📍 Fulfilled By Kitchen Location
            </strong>
            <div style="font-size:18px;font-weight:800;color:#111827;margin:4px 0 2px;">
                <?php echo esc_html($info['name']); ?>
            </div>
            <div style="font-size:14px;color:#374151;">
                <?php echo esc_html($info['address']); ?>
            </div>
        </div>
        <?php
    }

    public function render_wc_orders_inline_css() {
        $screen = function_exists('get_current_screen') ? get_current_screen() : null;
        if (!$screen) return;
        if (!in_array($screen->id, ['edit-shop_order', 'woocommerce_page_wc-orders'], true)) return;
        ?>
        <style>
            .column-tw_kitchen_location { width: 175px; }
            .tw-ord-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 4px 10px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 700;
                line-height: 1.2;
                white-space: nowrap;
            }
            .tw-ord-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                display: inline-block;
            }
            .tw-ord-cambridge {
                background: #fff7ed;
                color: #c2410c;
                border: 1px solid #fdba74;
            }
            .tw-ord-cambridge .tw-ord-dot { background: #ff6413; }
            .tw-ord-chelmsford {
                background: #ecfdf5;
                color: #065f46;
                border: 1px solid #6ee7b7;
            }
            .tw-ord-chelmsford .tw-ord-dot { background: #10b981; }
            .tw-ord-mode {
                font-size: 11px;
                color: #6b7280;
                margin-top: 3px;
                padding-left: 2px;
            }
        </style>
        <?php
    }

    // =========================================================================
    // DEFAULT SITE CONFIG & CRUD
    // =========================================================================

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
                    'secondaryBtnLink' => '/home#weekly-menu',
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
                    ['id' => 'drinks', 'title' => 'Chaas & Lassi', 'subtitle' => 'Refreshing homemade Masala Chaas, Sweet Lassi, and Alphonso Mango Lassi.', 'icon' => '🥤', 'image' => 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi-new.webp', 'link' => '/menu?category=Drinks'],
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

        $active_store = sanitize_key($_POST['active_store'] ?? 'cambridge');
        $active_sub = sanitize_key($_POST['active_sub'] ?? 'info');
        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=' . $sync_status . '&store=' . $active_store . '&sub=' . $active_sub));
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
            wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=restored&store=global&sub=safety'));
            exit;
        }
        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=no_history&store=global&sub=safety'));
        exit;
    }

    public function handle_reset() {
        if (!current_user_can('manage_options')) wp_die('Unauthorized');
        check_admin_referer('tw_fm_reset_action', 'tw_fm_reset_nonce');

        $this->push_history(self::get_config());
        delete_option(TW_FM_OPTION_KEY);
        $this->trigger_live_sync();

        wp_redirect(admin_url('admin.php?page=tw-frontend-manager&tw_msg=reset_ok&store=global&sub=safety'));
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

    /**
     * Render complete store editor block for one specific location (Cambridge or Chelmsford).
     */
    private function render_store_editor($store_slug, $loc_idx, $config, $sync, $days) {
        $loc = $config['locations'][$loc_idx];
        $hero = $config['hero'][$store_slug];
        $extras = $config['extraDelights'][$store_slug];
        $areas = $config['serviceAreas'][$store_slug];
        $is_cambridge = ($store_slug === 'cambridge');
        $bio_key = $is_cambridge ? 'cambridgeBio' : 'chelmsfordBio';
        $orders_url = admin_url('edit.php?post_type=shop_order&tw_kitchen_filter=' . $store_slug);
        if (class_exists('\Automattic\WooCommerce\Utilities\OrderUtil') && \Automattic\WooCommerce\Utilities\OrderUtil::custom_orders_table_usage_is_enabled()) {
            $orders_url = admin_url('admin.php?page=wc-orders&tw_kitchen_filter=' . $store_slug);
        }
        $products_url = admin_url('edit.php?post_type=product&product_cat=location-' . $store_slug);
        ?>
        <!-- Store Context Banner -->
        <div class="tw-store-banner <?php echo $is_cambridge ? 'tw-banner-cambridge' : 'tw-banner-chelmsford'; ?>">
            <div>
                <span class="tw-store-kicker"><?php echo $is_cambridge ? '🟠 STORE 1 • FLAGSHIP KITCHEN' : '🟢 STORE 2 • 100% PURE VEG KITCHEN'; ?></span>
                <h2><?php echo esc_html($loc['name']); ?></h2>
                <p><?php echo esc_html($loc['fullAddress']); ?> &nbsp;•&nbsp; <?php echo esc_html($loc['hours']); ?><?php echo !empty($loc['closedNote']) ? ' (' . esc_html($loc['closedNote']) . ')' : ''; ?></p>
            </div>
            <div class="tw-store-quicklinks">
                <a href="<?php echo esc_url($orders_url); ?>" class="button button-secondary">📦 View <?php echo esc_html($loc['shortName']); ?> Orders</a>
                <a href="<?php echo esc_url($products_url); ?>" class="button button-secondary">🍛 Edit <?php echo esc_html($loc['shortName']); ?> Products</a>
            </div>
        </div>

        <!-- Store Sub-Navigation -->
        <div class="tw-subtabs" data-store-subtabs="<?php echo esc_attr($store_slug); ?>">
            <button type="button" class="tw-subtab active" data-sub="info">📍 Store Info &amp; Hours</button>
            <button type="button" class="tw-subtab" data-sub="hero">🏠 Hero Banner</button>
            <?php if ($is_cambridge): ?>
                <button type="button" class="tw-subtab" data-sub="weekly">📅 Weekly Menu</button>
            <?php endif; ?>
            <button type="button" class="tw-subtab" data-sub="extras">✨ <?php echo $is_cambridge ? 'Extra Delights' : 'Street Food & Add-Ons'; ?></button>
            <button type="button" class="tw-subtab" data-sub="areas">🗺️ Service Areas</button>
        </div>

        <!-- SUB 1: STORE INFO & HOURS -->
        <div class="tw-subpanel active" data-store-panel="<?php echo esc_attr($store_slug); ?>" data-subpanel="info">
            <div class="tw-card">
                <h2>📍 <?php echo esc_html($loc['name']); ?> — Store Details, Hours &amp; Card Image</h2>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Kitchen Name</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][name]" value="<?php echo esc_attr($loc['name']); ?>" class="tw-input" required />
                    </div>
                    <div class="tw-field">
                        <label>Short Label (Header / Buttons)</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][shortName]" value="<?php echo esc_attr($loc['shortName']); ?>" class="tw-input" required />
                    </div>
                </div>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Top Badge</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][badge]" value="<?php echo esc_attr($loc['badge']); ?>" class="tw-input" />
                    </div>
                    <div class="tw-field">
                        <label>Cuisine Type</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][cuisine]" value="<?php echo esc_attr($loc['cuisine']); ?>" class="tw-input" />
                    </div>
                </div>
                <div class="tw-field">
                    <label>Store Description / Tagline (Location Selector Card)</label>
                    <textarea name="tw[locations][<?php echo $loc_idx; ?>][tagline]" rows="2" class="tw-input"><?php echo esc_textarea($loc['tagline']); ?></textarea>
                </div>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Street Address</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][address]" value="<?php echo esc_attr($loc['address']); ?>" class="tw-input" required />
                    </div>
                    <div class="tw-field">
                        <label>Store Phone Number</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][phone]" value="<?php echo esc_attr($loc['phone']); ?>" class="tw-input" required />
                    </div>
                </div>
                <div class="tw-row-3">
                    <div class="tw-field">
                        <label>City</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][city]" value="<?php echo esc_attr($loc['city']); ?>" class="tw-input" required />
                    </div>
                    <div class="tw-field">
                        <label>State</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][state]" value="<?php echo esc_attr($loc['state']); ?>" class="tw-input" required />
                    </div>
                    <div class="tw-field">
                        <label>Zip Code</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][zip]" value="<?php echo esc_attr($loc['zip']); ?>" class="tw-input" required />
                    </div>
                </div>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Opening Hours</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][hours]" value="<?php echo esc_attr($loc['hours']); ?>" class="tw-input" />
                    </div>
                    <div class="tw-field">
                        <label>Closed Day Note (Optional)</label>
                        <input type="text" name="tw[locations][<?php echo $loc_idx; ?>][closedNote]" value="<?php echo esc_attr($loc['closedNote'] ?? ''); ?>" placeholder="e.g. Closed Wednesdays" class="tw-input" />
                    </div>
                </div>
                <?php $this->render_image_field("tw[locations][$loc_idx][image]", $loc['image'], 'Location Card Banner Image'); ?>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Store Highlights (1 bullet per line)</label>
                        <textarea name="tw[locations][<?php echo $loc_idx; ?>][highlights_text]" rows="3" class="tw-input"><?php echo esc_textarea(implode("\n", $loc['highlights'])); ?></textarea>
                    </div>
                    <div class="tw-field">
                        <label>Footer Bio (shown when visitor selects <?php echo esc_html($loc['shortName']); ?>)</label>
                        <textarea name="tw[branding][<?php echo $bio_key; ?>]" rows="3" class="tw-input"><?php echo esc_textarea($config['branding'][$bio_key]); ?></textarea>
                    </div>
                </div>
            </div>
        </div>

        <!-- SUB 2: HERO BANNER -->
        <div class="tw-subpanel" data-store-panel="<?php echo esc_attr($store_slug); ?>" data-subpanel="hero">
            <div class="tw-card">
                <h2>🏠 <?php echo esc_html($loc['name']); ?> — Homepage Hero Banner</h2>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Headline Line 1</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][titleLine1]" value="<?php echo esc_attr($hero['titleLine1']); ?>" class="tw-input" required />
                    </div>
                    <div class="tw-field">
                        <label>Highlighted Headline Line 2 (Orange)</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][titleHighlight]" value="<?php echo esc_attr($hero['titleHighlight']); ?>" class="tw-input" required />
                    </div>
                </div>
                <div class="tw-field">
                    <label>Subtitle</label>
                    <textarea name="tw[hero][<?php echo $store_slug; ?>][subtitle]" rows="2" class="tw-input"><?php echo esc_textarea($hero['subtitle']); ?></textarea>
                </div>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Primary Button Text</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][primaryBtnText]" value="<?php echo esc_attr($hero['primaryBtnText']); ?>" class="tw-input" />
                    </div>
                    <div class="tw-field">
                        <label>Primary Button Link</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][primaryBtnLink]" value="<?php echo esc_attr($hero['primaryBtnLink']); ?>" class="tw-input" />
                    </div>
                </div>
                <div class="tw-row-2">
                    <div class="tw-field">
                        <label>Secondary Button Text</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][secondaryBtnText]" value="<?php echo esc_attr($hero['secondaryBtnText']); ?>" class="tw-input" />
                    </div>
                    <div class="tw-field">
                        <label>Secondary Button Link</label>
                        <input type="text" name="tw[hero][<?php echo $store_slug; ?>][secondaryBtnLink]" value="<?php echo esc_attr($hero['secondaryBtnLink']); ?>" class="tw-input" />
                    </div>
                </div>
                <?php $this->render_image_field("tw[hero][$store_slug][heroImage]", $hero['heroImage'], 'Hero Food Banner Image'); ?>
            </div>
        </div>

        <?php if ($is_cambridge): ?>
        <!-- SUB 3 (CAMBRIDGE ONLY): WEEKLY MENU -->
        <div class="tw-subpanel" data-store-panel="cambridge" data-subpanel="weekly">
            <div class="tw-card">
                <h2>📅 Cambridge &amp; Boston — 4-Week Daily Menu Rotation</h2>
                <p class="tw-help">This weekly menu applies only to Cambridge &amp; Boston (automatically hidden for Chelmsford, MA). Edit any day's dish name safely below.</p>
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
        <?php endif; ?>

        <!-- SUB 4: EXTRA DELIGHTS -->
        <div class="tw-subpanel" data-store-panel="<?php echo esc_attr($store_slug); ?>" data-subpanel="extras">
            <div class="tw-card">
                <h2>✨ <?php echo esc_html($loc['name']); ?> — <?php echo $is_cambridge ? 'Extra Delights (5 Cards)' : 'Street Food & Add-Ons (5 Cards)'; ?></h2>
                <div class="tw-grid-2">
                    <?php foreach ($extras as $i => $card): ?>
                        <div class="tw-subcard">
                            <div class="tw-row-2">
                                <div class="tw-field">
                                    <label>Card Title</label>
                                    <input type="text" name="tw[extraDelights][<?php echo $store_slug; ?>][<?php echo $i; ?>][title]" value="<?php echo esc_attr($card['title']); ?>" class="tw-input" />
                                </div>
                                <div class="tw-field">
                                    <label>Icon Emoji</label>
                                    <input type="text" name="tw[extraDelights][<?php echo $store_slug; ?>][<?php echo $i; ?>][icon]" value="<?php echo esc_attr($card['icon']); ?>" class="tw-input" />
                                </div>
                            </div>
                            <div class="tw-field">
                                <label>Subtitle</label>
                                <input type="text" name="tw[extraDelights][<?php echo $store_slug; ?>][<?php echo $i; ?>][subtitle]" value="<?php echo esc_attr($card['subtitle']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Link Path</label>
                                <input type="text" name="tw[extraDelights][<?php echo $store_slug; ?>][<?php echo $i; ?>][link]" value="<?php echo esc_attr($card['link']); ?>" class="tw-input" />
                            </div>
                            <?php $this->render_image_field("tw[extraDelights][$store_slug][$i][image]", $card['image'], 'Card Image'); ?>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>

        <!-- SUB 5: SERVICE AREAS -->
        <div class="tw-subpanel" data-store-panel="<?php echo esc_attr($store_slug); ?>" data-subpanel="areas">
            <div class="tw-card">
                <h2>🗺️ <?php echo esc_html($loc['name']); ?> — Service Zones &amp; Zip Codes</h2>
                <div class="tw-grid-2">
                    <?php foreach ($areas as $i => $zone): ?>
                        <div class="tw-subcard">
                            <div class="tw-row-2">
                                <div class="tw-field">
                                    <label>Zone Title</label>
                                    <input type="text" name="tw[serviceAreas][<?php echo $store_slug; ?>][<?php echo $i; ?>][title]" value="<?php echo esc_attr($zone['title']); ?>" class="tw-input" />
                                </div>
                                <div class="tw-field">
                                    <label>Badge Label</label>
                                    <input type="text" name="tw[serviceAreas][<?php echo $store_slug; ?>][<?php echo $i; ?>][badge]" value="<?php echo esc_attr($zone['badge']); ?>" class="tw-input" />
                                </div>
                            </div>
                            <div class="tw-field">
                                <label>Neighborhoods</label>
                                <input type="text" name="tw[serviceAreas][<?php echo $store_slug; ?>][<?php echo $i; ?>][neighborhoods]" value="<?php echo esc_attr($zone['neighborhoods']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>Zip Codes</label>
                                <input type="text" name="tw[serviceAreas][<?php echo $store_slug; ?>][<?php echo $i; ?>][zips]" value="<?php echo esc_attr($zone['zips']); ?>" class="tw-input" />
                            </div>
                        </div>
                    <?php endforeach; ?>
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
        $active_store = sanitize_key($_GET['store'] ?? 'cambridge');
        if (!in_array($active_store, ['cambridge', 'chelmsford', 'global'], true)) {
            $active_store = 'cambridge';
        }
        $active_sub = sanitize_key($_GET['sub'] ?? 'info');
        $msg = sanitize_key($_GET['tw_msg'] ?? '');
        $days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

        $all_orders_url = admin_url('edit.php?post_type=shop_order');
        if (class_exists('\Automattic\WooCommerce\Utilities\OrderUtil') && \Automattic\WooCommerce\Utilities\OrderUtil::custom_orders_table_usage_is_enabled()) {
            $all_orders_url = admin_url('admin.php?page=wc-orders');
        }
        ?>
        <div class="wrap tw-fm-wrap">
            <div class="tw-fm-header">
                <div>
                    <h1>🍱 Tiffin Wales — Store-by-Store Frontend Editor</h1>
                    <p>Pick a kitchen location below to edit its exact content safely — plus automatic Kitchen Location badges &amp; filters in WooCommerce Orders.</p>
                </div>
                <div class="tw-fm-header-actions">
                    <a href="<?php echo esc_url($all_orders_url); ?>" class="button button-secondary">📦 WooCommerce Orders</a>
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

            <!-- TOP-LEVEL STORE LOCATION SWITCHER -->
            <div class="tw-store-switcher" data-initial-store="<?php echo esc_attr($active_store); ?>" data-initial-sub="<?php echo esc_attr($active_sub); ?>">
                <button type="button" class="tw-store-card-tab tw-store-cambridge active" data-store="cambridge">
                    <span class="tw-store-card-badge">🟠 Store 1</span>
                    <strong>Cambridge &amp; Boston</strong>
                    <small>1001 Massachusetts Ave • Veg, Non-Veg &amp; Weekly Menu</small>
                </button>
                <button type="button" class="tw-store-card-tab tw-store-chelmsford" data-store="chelmsford">
                    <span class="tw-store-card-badge">🟢 Store 2</span>
                    <strong>Chelmsford, MA (Pure Veg)</strong>
                    <small>90 Drum Hill Rd • Pure Veg Tiffins &amp; Street Food</small>
                </button>
                <button type="button" class="tw-store-card-tab tw-store-global" data-store="global">
                    <span class="tw-store-card-badge">🌐 Shared</span>
                    <strong>Global Settings &amp; Safety Net</strong>
                    <small>WhatsApp, Delivery Fees, Tax, Live Sync &amp; Undo</small>
                </button>
            </div>

            <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" id="tw-fm-main-form">
                <input type="hidden" name="action" value="tw_fm_save" />
                <input type="hidden" name="active_store" id="tw-active-store-input" value="<?php echo esc_attr($active_store); ?>" />
                <input type="hidden" name="active_sub" id="tw-active-sub-input" value="<?php echo esc_attr($active_sub); ?>" />
                <?php wp_nonce_field('tw_fm_save_action', 'tw_fm_nonce'); ?>

                <!-- STORE PANEL 1: CAMBRIDGE & BOSTON -->
                <div class="tw-store-panel active" id="store-panel-cambridge">
                    <?php $this->render_store_editor('cambridge', 0, $config, $sync, $days); ?>
                </div>

                <!-- STORE PANEL 2: CHELMSFORD, MA -->
                <div class="tw-store-panel" id="store-panel-chelmsford">
                    <?php $this->render_store_editor('chelmsford', 1, $config, $sync, $days); ?>
                </div>

                <!-- STORE PANEL 3: GLOBAL SETTINGS -->
                <div class="tw-store-panel" id="store-panel-global">
                    <div class="tw-subtabs" data-store-subtabs="global">
                        <button type="button" class="tw-subtab active" data-sub="branding">🎨 Brand &amp; WhatsApp</button>
                        <button type="button" class="tw-subtab" data-sub="delivery">🚚 Delivery Fees &amp; Tax</button>
                        <button type="button" class="tw-subtab" data-sub="sync">⚡ Live Sync &amp; Orders</button>
                    </div>

                    <!-- GLOBAL SUB 1: BRANDING -->
                    <div class="tw-subpanel active" data-store-panel="global" data-subpanel="branding">
                        <div class="tw-card">
                            <h2>🎨 Brand, WhatsApp &amp; Social Settings (All Locations)</h2>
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
                                    <label>WhatsApp Number (digits only, e.g. 19783288409)</label>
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
                                <label>Copyright Text</label>
                                <input type="text" name="tw[branding][copyrightText]" value="<?php echo esc_attr($config['branding']['copyrightText']); ?>" class="tw-input" />
                            </div>
                            <div class="tw-field">
                                <label>
                                    <input type="checkbox" name="tw[branding][openLocationGateOnHome]" value="1" <?php checked(!empty($config['branding']['openLocationGateOnHome'])); ?> />
                                    Always show Location Selection screen when visitor opens the base website URL
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- GLOBAL SUB 2: DELIVERY & TAX -->
                    <div class="tw-subpanel" data-store-panel="global" data-subpanel="delivery">
                        <div class="tw-card">
                            <h2>🚚 Distance-Based Delivery Fees &amp; MA Meals Tax</h2>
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

                    <!-- GLOBAL SUB 3: LIVE SYNC & ORDER TRACKING -->
                    <div class="tw-subpanel" data-store-panel="global" data-subpanel="sync">
                        <div class="tw-grid-2">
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

                            <div class="tw-card">
                                <h2>📦 Multi-Location Order Tracking (Active)</h2>
                                <p class="tw-help">This plugin automatically identifies which kitchen every WooCommerce order belongs to:</p>
                                <ul style="margin:0 0 14px 18px;list-style:disc;color:#374151;line-height:1.65;">
                                    <li><strong>Orders Table Column:</strong> Color-coded badge (🟠 Cambridge vs 🟢 Chelmsford) + Pickup/Delivery mode.</li>
                                    <li><strong>Filter by Kitchen:</strong> Filter dropdown at the top of <em>WooCommerce → Orders</em>.</li>
                                    <li><strong>Order Emails:</strong> Subject line starts with <code>[Cambridge &amp; Boston]</code> or <code>[Chelmsford, MA]</code> + highlighted banner inside the email.</li>
                                    <li><strong>Order Edit Page:</strong> Clear kitchen box with ability to reassign kitchen if needed.</li>
                                </ul>
                                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                                    <a href="<?php echo esc_url(add_query_arg('tw_kitchen_filter', 'cambridge', $all_orders_url)); ?>" class="button button-secondary">🟠 Cambridge Orders</a>
                                    <a href="<?php echo esc_url(add_query_arg('tw_kitchen_filter', 'chelmsford', $all_orders_url)); ?>" class="button button-secondary">🟢 Chelmsford Orders</a>
                                </div>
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
