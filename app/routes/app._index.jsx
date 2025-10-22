import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { 
  Page, 
  Card, 
  Text, 
  BlockStack,
  InlineStack,
  Button,
  Badge,
  Box,
  Thumbnail,
  ProgressBar
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import styles from "../styles/dashboard.module.css";

export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);
  const shopName = session.shop.replace('.myshopify.com', '');
  
  return { shopName };
};

export default function Dashboard() {
  const { shopName } = useLoaderData();
  
  // Usage data - in a real app, this would come from your backend
  const usageData = {
    currentRevenue: 0.00,
    planLimit: Infinity, // ∞ for unlimited plans
    resetDate: "Nov 01, 2025",
    progressPercentage: 0
  };

  return (
    <Page fullWidth>
      <BlockStack gap="500">
        {/* Header Row: Greeting + Hero */}
        <InlineStack gap="400" wrap={false}>
          {/* Greeting Section */}
          <Card>
            <BlockStack gap="200">
              <Text as="h2" variant="headingLg">
                Hi, {shopName}! 👋
              </Text>
              <Text as="p" variant="bodyMd" tone="subdued">
              Here's your performance overview for today
              </Text>
              
              {/* Current Plan Display */}
              <Box paddingBlockStart="300">
                <Card background="bg-surface-secondary" className={styles.planCard}>
                  <BlockStack gap="200">
                    <InlineStack align="space-between" blockAlign="center">
                      <BlockStack gap="100">
                        <Text as="p" variant="bodyMd" fontWeight="semibold" className={styles.planTitle}>
                          Current Plan
                        </Text>
                        <InlineStack gap="200" align="start">
                          <Badge tone="success" className={styles.planBadge}>Pro</Badge>
                          <Text as="p" variant="bodyLg" fontWeight="bold" className={styles.planPrice}>
                            $29.99/month
                          </Text>
                        </InlineStack>
                      </BlockStack>
                      <Button variant="secondary" size="slim" className={styles.upgradeButton}>
                        Upgrade
                      </Button>
                    </InlineStack>
                    <Text as="p" variant="bodySm" tone="subdued" className={styles.planDescription}>
                      From $2,000.00 to $10,000.00 in monthly revenue from Moon Bundle
                    </Text>
                  </BlockStack>
                </Card>
              </Box>
            </BlockStack>
          </Card>

          {/* Hero Section */}
          <Box width="100%">
            <Card className={styles.hero}>
              <BlockStack gap="200">
                <Text as="h1" variant="heading2xl" alignment="center">
                  Maximize Your Revenue Across the Customer Journey
                </Text>
                <Text as="p" variant="bodyLg" alignment="center">
              Drive conversions at every stage: Before Add to Cart, During Cart, and After Purchase
                </Text>
                
                {/* Usage Progress Bar */}
                <Box paddingBlockStart="400">
                  <Card background="bg-surface" className={styles.usageCard}>
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="center">
                        <Text as="p" variant="bodyMd" fontWeight="semibold" className={styles.usageTitle}>
                          Usage: ${usageData.currentRevenue.toFixed(2)}/{usageData.planLimit === Infinity ? '∞' : `$${usageData.planLimit.toLocaleString()}`}
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          {usageData.progressPercentage}%
                        </Text>
                      </InlineStack>
                      <ProgressBar 
                        progress={usageData.progressPercentage} 
                        size="small"
                        color={usageData.progressPercentage > 80 ? "critical" : usageData.progressPercentage > 60 ? "warning" : "highlight"}
                      />
                      <Text as="p" variant="bodySm" tone="subdued" alignment="center">
                        Resets on {usageData.resetDate}
                      </Text>
                    </BlockStack>
                  </Card>
                </Box>
              </BlockStack>
            </Card>
          </Box>
        </InlineStack>

        {/* Performance Overview Section */}
        <Card className={styles.performanceCard}>
          <BlockStack gap="400">
            <Text as="h2" variant="headingLg" alignment="center">
              Performance Statistics
            </Text>
            
            <InlineStack gap="400" wrap={false}>
              <Box width="100%">
                <Card background="bg-surface-secondary">
                  <BlockStack gap="200" align="center">
                    <Text as="p" variant="heading2xl" fontWeight="bold" className={styles.metricValue}>
                      $10,840
                    </Text>
                    <Text as="p" variant="bodyMd" tone="subdued">
                      Total Revenue Generated
                    </Text>
                    <Badge tone="success" className={styles.metricTrend}>↑ 24% vs last month</Badge>
                  </BlockStack>
                </Card>
              </Box>

              <Box width="100%">
                <Card background="bg-surface-secondary">
                  <BlockStack gap="200" align="center">
                    <Text as="p" variant="heading2xl" fontWeight="bold" className={styles.metricValue}>
                      30.2%
                    </Text>
                    <Text as="p" variant="bodyMd" tone="subdued">
                      Average AOV Increase
                    </Text>
                    <Badge tone="success" className={styles.metricTrend}>↑ 5.3% vs last month</Badge>
                  </BlockStack>
                </Card>
              </Box>

              <Box width="100%">
                <Card background="bg-surface-secondary">
                  <BlockStack gap="200" align="center">
                    <Text as="p" variant="heading2xl" fontWeight="bold" className={styles.metricValue}>
                      2,847
                    </Text>
                    <Text as="p" variant="bodyMd" tone="subdued">
                      Customers Converted
                    </Text>
                    <Badge tone="success" className={styles.metricTrend}>↑ 18% vs last month</Badge>
                  </BlockStack>
                </Card>
              </Box>

              <Box width="100%">
                <Card background="bg-surface-secondary">
                  <BlockStack gap="200" align="center">
                    <Text as="p" variant="heading2xl" fontWeight="bold" className={styles.metricValue}>
                      68%
                    </Text>
                    <Text as="p" variant="bodyMd" tone="subdued">
                      Offer Acceptance Rate
                    </Text>
                    <Badge tone="success" className={styles.metricTrend}>↑ 3% vs last month</Badge>
                  </BlockStack>
                </Card>
              </Box>
            </InlineStack>
          </BlockStack>
        </Card>

        {/* Funnel Stages Section */}
        <BlockStack gap="400">
          <Text as="h2" variant="headingLg" alignment="center">
            Revenue Optimization Stages
          </Text>

          <InlineStack gap="400" wrap={false}>
            {/* Stage 1: Before Add to Cart */}
            <Box width="100%">
              <Card>
                <BlockStack gap="400">
                  <Card background="bg-surface-secondary">
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="start">
                        <BlockStack gap="200">
                          <Badge tone="info" className={styles.stageBadge}>Stage 1</Badge>
                          <Text as="h3" variant="headingMd">
                            Before Add to Cart
                          </Text>
                        </BlockStack>
                        <Box className={styles.aovMetric} padding="300" borderRadius="200">
                          <BlockStack gap="050">
                            <Text as="p" variant="headingLg" fontWeight="bold">
                              +28.5%
                            </Text>
                            <Text as="p" variant="bodySm">
                              AOV Increase
                            </Text>
                          </BlockStack>
                        </Box>
                      </InlineStack>
                      <Text as="p" variant="bodyMd" tone="subdued">
                Capture customer interest with compelling bundles and offers on product pages
                      </Text>
                    </BlockStack>
                  </Card>

                  <BlockStack gap="300">
                    {/* Bundles */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">📦</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            Bundles
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>5 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $2,450
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>

                    {/* Free Gifts */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">🎁</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            Free Gifts
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>3 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $890
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>

                    {/* Add-ons */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">➕</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            Add-ons
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>2 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $650
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>

                    {/* Quantity Breaks */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">📊</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            Quantity Breaks
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>2 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $1,200
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>
                  </BlockStack>

                  <Box paddingBlockStart="400">
                    <InlineStack gap="200">
                      <Button variant="primary" onClick={() => alert('Create new bundle')}>
                  + New Bundle
                      </Button>
                      <Button onClick={() => alert('View all bundles')}>
                  View All
                      </Button>
                    </InlineStack>
                  </Box>
                </BlockStack>
              </Card>
            </Box>

            {/* Stage 2: Cart - COMING SOON */}
            <Box width="100%">
              <Card>
                <BlockStack gap="400">
                  <Card background="bg-surface-secondary">
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="start">
                        <BlockStack gap="200">
                          <Badge tone="attention" className={styles.stageBadge}>Stage 2 - INCOMING</Badge>
                          <Text as="h3" variant="headingMd">
                            Cart Page
                          </Text>
                        </BlockStack>
                        <Box className={`${styles.aovMetric} ${styles.aovMetricDisabled}`} padding="300" borderRadius="200">
                          <BlockStack gap="050">
                            <Text as="p" variant="headingLg" fontWeight="bold">
                              --
                            </Text>
                            <Text as="p" variant="bodySm">
                              AOV Increase
                            </Text>
                          </BlockStack>
                        </Box>
                      </InlineStack>
                      <Text as="p" variant="bodyMd" tone="subdued">
                        Increase cart value with strategic upsells and cross-sells in the cart drawer
                      </Text>
                      <Box paddingBlockStart="200">
                        <Badge tone="warning" className={styles.comingSoonBadge}>Coming Soon</Badge>
                      </Box>
                    </BlockStack>
                  </Card>

                  <Card background="bg-surface-secondary">
                    <BlockStack gap="400">
                      <InlineStack gap="300" align="center" blockAlign="center">
                        <Text as="p" variant="heading2xl">🛒</Text>
                        <Text as="h3" variant="headingMd" fontWeight="bold">
                          Powerful Cart Optimization Features
                        </Text>
                      </InlineStack>
                      
                      <BlockStack gap="200">
                        <InlineStack gap="200" align="start">
                          <Badge tone="success">✓</Badge>
                          <Text as="p" variant="bodyMd">Cart Drawer Upsells</Text>
                        </InlineStack>
                        <InlineStack gap="200" align="start">
                          <Badge tone="success">✓</Badge>
                          <Text as="p" variant="bodyMd">Smart Cross-Sells</Text>
                        </InlineStack>
                        <InlineStack gap="200" align="start">
                          <Badge tone="success">✓</Badge>
                          <Text as="p" variant="bodyMd">Order Bumps</Text>
                        </InlineStack>
                        <InlineStack gap="200" align="start">
                          <Badge tone="success">✓</Badge>
                          <Text as="p" variant="bodyMd">Progressive Discounts</Text>
                        </InlineStack>
                      </BlockStack>

                      <Box paddingBlockStart="200">
                        <Text as="p" variant="bodySm" tone="subdued" alignment="center">
                          These powerful features will be available soon
                        </Text>
                      </Box>
                    </BlockStack>
                  </Card>

                  <Box paddingBlockStart="400">
                    <InlineStack gap="200">
                      <Button variant="primary" disabled>
                  + New Cart Offer
                      </Button>
                      <Button disabled>
                  View All
                      </Button>
                    </InlineStack>
                  </Box>
                </BlockStack>
              </Card>
            </Box>

          {/* Stage 3: After Add to Cart */}
            <Box width="100%">
              <Card>
                <BlockStack gap="400">
                  <Card background="bg-surface-secondary">
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="start">
                        <BlockStack gap="200">
                          <Badge tone="success" className={styles.stageBadge}>Stage 3</Badge>
                          <Text as="h3" variant="headingMd">
                            After Add to Cart
                          </Text>
                        </BlockStack>
                        <Box className={styles.aovMetric} padding="300" borderRadius="200">
                          <BlockStack gap="050">
                            <Text as="p" variant="headingLg" fontWeight="bold">
                              +32.8%
                            </Text>
                            <Text as="p" variant="bodySm">
                              AOV Increase
                            </Text>
                          </BlockStack>
                        </Box>
                      </InlineStack>
                      <Text as="p" variant="bodyMd" tone="subdued">
                Maximize revenue with post-purchase upsells and thank you page offers
                      </Text>
                    </BlockStack>
                  </Card>

                  <BlockStack gap="300">
                    {/* One-Click Upsells */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">⚡</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            One-Click Upsells
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>5 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $3,200
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>

                    {/* Thank You Page Offers */}
                    <Card background="bg-surface-secondary">
                      <InlineStack gap="300" align="start">
                        <Box background="bg-surface" padding="300" borderRadius="200">
                          <Text as="p" variant="headingLg">🎉</Text>
                        </Box>
                        <BlockStack gap="200">
                          <Text as="h4" variant="bodyLg" fontWeight="semibold">
                            Thank You Page Offers
                          </Text>
                          <InlineStack gap="200" align="start">
                            <Badge>3 active</Badge>
                            <Text as="span" variant="bodyLg" fontWeight="bold" className={styles.offerRevenue}>
                              $1,450
                            </Text>
                          </InlineStack>
                        </BlockStack>
                      </InlineStack>
                    </Card>
                  </BlockStack>

                  <Box paddingBlockStart="400">
                    <InlineStack gap="200">
                      <Button variant="primary" onClick={() => alert('Create new offer')}>
                  + New Offer
                      </Button>
                      <Button onClick={() => alert('View all offers')}>
                  View All
                      </Button>
                    </InlineStack>
                  </Box>
                </BlockStack>
              </Card>
            </Box>
          </InlineStack>
        </BlockStack>

        {/* Affiliate Program & Upcoming Features Section */}
        <InlineStack gap="400" wrap={false}>
          {/* Affiliate Program - 50% */}
          <Box width="100%" className={styles.equalBox}>
            <Card className={styles.affiliateCard}>
              <BlockStack gap="400">
                <InlineStack align="space-between" blockAlign="start">
                  <BlockStack gap="200">
                    <InlineStack gap="200" align="start">
                      <Box className={styles.affiliateIcon}>
                        <Text as="p" variant="heading2xl">💰</Text>
                      </Box>
                      <BlockStack gap="100">
                        <Text as="h2" variant="headingLg" className={styles.affiliateTitle}>
                          Your Affiliate Program
                        </Text>
                        <Text as="p" variant="bodyMd" className={styles.affiliateSubtitle}>
                          Earn 50% lifetime commission by referring Moon Bundle to other merchants
                        </Text>
                      </BlockStack>
                    </InlineStack>
                  </BlockStack>
                  <Box paddingBlockStart="200">
                    <Button variant="primary" size="slim" className={styles.affiliateButton}>
                      Manage Affiliates
                    </Button>
                  </Box>
                </InlineStack>

                <Card background="bg-surface" className={styles.affiliateLinkCard}>
                  <BlockStack gap="300">
                    <Text as="h3" variant="headingMd" className={styles.linkTitle}>
                      Your Affiliate Link
                    </Text>
                    <Box className={styles.linkContainer}>
                      <Text as="p" variant="bodySm" fontFamily="mono" className={styles.affiliateLink}>
                        https://moonbundle.beyondagency.store/affiliate-link?ref=CH436HWLVV
                      </Text>
                    </Box>
                    <Text as="p" variant="bodySm" className={styles.linkDescription}>
                      Share this link to earn 50% lifetime commission on every referral
                    </Text>
                    <Box paddingBlockStart="200">
                      <InlineStack gap="200" align="start">
                        <Button variant="secondary" size="slim" className={styles.actionButton}>
                          Copy Link
                        </Button>
                        <Button variant="secondary" size="slim" className={styles.actionButton}>
                          Share
                        </Button>
                      </InlineStack>
                    </Box>
                  </BlockStack>
                </Card>

                <InlineStack gap="200" wrap={false}>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.commissionValue}>
                          50%
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Lifetime Commission
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.earningsValue}>
                          $0.00
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Total Earned
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.referralsValue}>
                          0
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Referrals
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                </InlineStack>
              </BlockStack>
            </Card>
          </Box>

          {/* Upcoming Features - 50% */}
          <Box width="100%" className={styles.equalBox}>
            <Card className={styles.upcomingCard}>
              <BlockStack gap="400">
                <InlineStack align="space-between" blockAlign="start">
                  <BlockStack gap="200">
                    <InlineStack gap="200" align="start">
                      <Box className={styles.upcomingIcon}>
                        <Text as="p" variant="heading2xl">🚀</Text>
                      </Box>
                      <BlockStack gap="100">
                        <Text as="h2" variant="headingLg" className={styles.upcomingTitle}>
                          New Features Coming Soon
                        </Text>
                        <Text as="p" variant="bodyMd" className={styles.upcomingSubtitle}>
                          Exciting updates in development to enhance your Moon Bundle experience
                        </Text>
                      </BlockStack>
                    </InlineStack>
                  </BlockStack>
                  <Box paddingBlockStart="200">
                    <Button variant="secondary" size="slim" className={styles.roadmapButton}>
                      View Roadmap
                    </Button>
                  </Box>
                </InlineStack>

                <Card background="bg-surface" className={styles.featuresCard}>
                  <BlockStack gap="200">
                    <Text as="h3" variant="headingMd" className={styles.featuresTitle}>
                      What's Coming Next
                    </Text>
                    <BlockStack gap="150">
                      <InlineStack gap="200" align="start">
                        <Box className={styles.featureIcon}>
                          <Text as="p" variant="bodyLg">🎁</Text>
                        </Box>
                        <BlockStack gap="050">
                          <Text as="p" variant="bodyMd" fontWeight="semibold">
                            Upsell Gift Offers
                          </Text>
                          <Text as="p" variant="bodySm" tone="subdued">
                            Smart gift recommendations
                          </Text>
                        </BlockStack>
                      </InlineStack>
                      <InlineStack gap="200" align="start">
                        <Box className={styles.featureIcon}>
                          <Text as="p" variant="bodyLg">📊</Text>
                        </Box>
                        <BlockStack gap="050">
                          <Text as="p" variant="bodyMd" fontWeight="semibold">
                            Advanced Analytics
                          </Text>
                          <Text as="p" variant="bodySm" tone="subdued">
                            Performance insights
                          </Text>
                        </BlockStack>
                      </InlineStack>
                    </BlockStack>
                  </BlockStack>
                </Card>

                <InlineStack gap="200" wrap={false}>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.upcomingValue}>
                          Q1 2025
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Release Date
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.upcomingValue}>
                          3
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          New Features
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                  <Box width="100%" className={styles.metricCard}>
                    <Card background="bg-surface-secondary">
                      <BlockStack gap="200" align="center">
                        <Text as="p" variant="headingLg" fontWeight="bold" className={styles.upcomingValue}>
                          Beta
                        </Text>
                        <Text as="p" variant="bodySm" tone="subdued">
                          Status
                        </Text>
                      </BlockStack>
                    </Card>
                  </Box>
                </InlineStack>
              </BlockStack>
            </Card>
          </Box>
        </InlineStack>

        {/* Preferred Partners Section - Collage Design */}
        <Box className={styles.collageContainer} style={{ marginTop: '0' }}>
          <BlockStack gap="600">
            {/* Collage Header */}
            <InlineStack align="center" blockAlign="center" gap="400">
              <Box className={styles.collageIcon}>
                <Text as="p" variant="heading2xl">🎨</Text>
              </Box>
              <BlockStack gap="200" align="center">
                <Text as="h2" variant="headingLg" className={styles.collageTitle}>
                  Creative Partners
                </Text>
                <Text as="p" variant="bodyMd" className={styles.collageSubtitle}>
                  Handpicked apps that work beautifully together
                </Text>
              </BlockStack>
            </InlineStack>

            {/* Collage Grid */}
            <Box className={styles.collageGrid}>
              {/* Featured Partner - Large Card */}
              <Box className={styles.collageItem1}>
                <Card className={styles.featuredCollageCard}>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="start">
                      <BlockStack gap="300">
                        <InlineStack gap="300" align="start">
                          <Box className={styles.collageLogo}>
                            <Thumbnail
                              source="https://www.onially.com/cdn/shop/files/Logo_Onially_noir.png"
                  alt="Onially"
                              size="large"
                            />
                          </Box>
                          <BlockStack gap="200">
                            <InlineStack gap="200" align="start">
                              <Text as="h3" variant="headingLg" className={styles.collageName}>
                                Onially
                              </Text>
                              <Badge tone="success" className={styles.collageBadge}>Featured</Badge>
                            </InlineStack>
                            <Text as="p" variant="bodyMd" className={styles.collageCategory}>
                              Customer Service Excellence
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodyLg" className={styles.collageDescription}>
                  Professional customer service for e-commerce: brand and dropshipping. Complete management, virtual assistance, AI solutions.
                        </Text>
                        <InlineStack gap="200" wrap={true}>
                          <Box className={styles.collageTag}>
                            <Text as="p" variant="bodySm">🤖 AI-Powered</Text>
                          </Box>
                          <Box className={styles.collageTag}>
                            <Text as="p" variant="bodySm">📞 24/7 Support</Text>
                          </Box>
                          <Box className={styles.collageTag}>
                            <Text as="p" variant="bodySm">⚡ Fast Response</Text>
                          </Box>
                        </InlineStack>
                      </BlockStack>
                      <Button variant="primary" size="slim" className={styles.collageButton}>
                        Get Started
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Card>
              </Box>

              {/* DECO - Medium Card */}
              <Box className={styles.collageItem2}>
                <Card className={styles.mediumCollageCard}>
                  <BlockStack gap="300">
                    <InlineStack align="space-between" blockAlign="start">
                      <BlockStack gap="200">
                        <InlineStack gap="200" align="start">
                          <Box className={styles.collageLogoSmall}>
                            <Thumbnail
                              source="https://cdn.shopify.com/app-store/listing_images/13484bd181d58bce4fa70e4baa708e2f/icon/CJuBqcmj-IYDEAE=.jpeg"
                              alt="DECO"
                              size="medium"
                            />
                          </Box>
                          <BlockStack gap="100">
                            <Text as="h3" variant="headingMd" className={styles.collageName}>
                              DECO
                            </Text>
                            <Text as="p" variant="bodySm" className={styles.collageCategory}>
                              Visual Marketing
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodyMd" className={styles.collageDescription}>
                  Boost sales with eye-catching badges, product labels & banner bars.
                        </Text>
                        <InlineStack gap="200" align="start">
                          <Box className={styles.ratingCollage}>
                            <Text as="p" variant="bodyMd" fontWeight="bold" className={styles.stars}>
                              ⭐⭐⭐⭐⭐
                            </Text>
                            <Text as="p" variant="bodySm" tone="subdued">
                              4.9 (781)
                            </Text>
                          </Box>
                        </InlineStack>
                      </BlockStack>
                      <Button variant="secondary" size="slim" className={styles.collageButton}>
                        Explore
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Card>
              </Box>

              {/* Chazify - Small Card */}
              <Box className={styles.collageItem3}>
                <Card className={styles.smallCollageCard}>
                  <BlockStack gap="200">
                    <InlineStack align="space-between" blockAlign="start">
                      <BlockStack gap="200">
                        <InlineStack gap="200" align="start">
                          <Box className={styles.collageLogoSmall}>
                            <Thumbnail
                              source="https://cdn.shopify.com/app-store/listing_images/503a9dd92c4f92c285315f35dd858797/icon/CJr3ysaQrIQDEAE=.jpeg"
                              alt="Chazify"
                              size="medium"
                            />
                          </Box>
                          <BlockStack gap="100">
                            <Text as="h3" variant="headingMd" className={styles.collageName}>
                              Chazify
                            </Text>
                            <Text as="p" variant="bodySm" className={styles.collageCategory}>
                              Reviews & Trust
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodySm" className={styles.collageDescription}>
                          Automate post-purchase reviews with customizable layouts.
                        </Text>
                      </BlockStack>
                      <Button variant="secondary" size="slim" className={styles.collageButton}>
                        Try
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Card>
              </Box>



            </Box>
          </BlockStack>
        </Box>
      </BlockStack>
    </Page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
