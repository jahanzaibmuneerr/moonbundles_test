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
      <BlockStack gap="300">
        {/* Header Row: Greeting + Hero */}
        <InlineStack gap="200" wrap={false}>
          {/* Greeting Section */}
          <Card>
            <BlockStack gap="100">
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
              <BlockStack gap="100">
                <Text as="h1" variant="headingLg" alignment="center">
                  Maximize Your Revenue Across the Customer Journey
                </Text>
                <Text as="p" variant="bodyLg" alignment="center">
              Drive conversions at every stage: Before Add to Cart, During Cart, and After Purchase
                </Text>
                
                {/* Usage Progress Bar */}
                <Box paddingBlockStart="200">
                  <Card background="bg-surface" className={styles.usageCard}>
                    <BlockStack gap="200">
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


        {/* Funnel Stages Section */}
        <BlockStack gap="300">
          <Text as="h2" variant="headingLg" alignment="center">
            Revenue Optimization Stages
          </Text>

          <InlineStack gap="200" wrap={false}>
            {/* Stage 1: Before Add to Cart */}
            <Box width="100%">
              <Card>
                <BlockStack gap="300">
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
                      <Box paddingBlockStart="200">
                        <InlineStack gap="200">
                          <Button variant="primary" size="slim" onClick={() => alert('Create new bundle')}>
                            + New Bundle
                          </Button>
                          <Button size="slim" onClick={() => alert('View all bundles')}>
                            View All
                          </Button>
                          <Button variant="secondary" size="slim" onClick={() => alert('View analytics for bundles')}>
                            Analytics
                          </Button>
                        </InlineStack>
                      </Box>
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
                                Bundles with gifts and discounts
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

                  </BlockStack>

                </BlockStack>
              </Card>
            </Box>

            {/* Stage 2: Cart - COMING SOON */}
            <Box width="100%">
              <Card>
                <BlockStack gap="300">
                  <Card background="bg-surface-secondary">
                    <BlockStack gap="300">
                      <InlineStack align="space-between" blockAlign="start">
                        <BlockStack gap="200">
                          <Badge tone="attention" className={styles.stageBadge}>Stage 2 - INCOMING</Badge>
                          <Text as="h3" variant="headingMd">
                            In Cart (Drawer)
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
                        <InlineStack gap="200">
                          <Button variant="primary" size="slim" disabled onClick={() => alert('Create new cart offer')}>
                            + New Cart Offer
                          </Button>
                          <Button size="slim" disabled onClick={() => alert('View all cart offers')}>
                  View All
                          </Button>
                          <Button variant="secondary" size="slim" disabled onClick={() => alert('View analytics for cart offers')}>
                            Analytics
                          </Button>
                        </InlineStack>
                      </Box>
                      <Box paddingBlockStart="200">
                        <Badge tone="warning" className={styles.comingSoonBadge}>Coming Soon</Badge>
                      </Box>
                    </BlockStack>
                  </Card>

                  <Card background="bg-surface-secondary">
                    <BlockStack gap="300">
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

                </BlockStack>
              </Card>
            </Box>

            {/* Stage 3: After Add to Cart */}
            <Box width="100%">
              <Card>
                <BlockStack gap="300">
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
                      <Box paddingBlockStart="200">
                        <InlineStack gap="200">
                          <Button variant="primary" size="slim" onClick={() => alert('Create new offer')}>
                            + New Offer
                          </Button>
                          <Button size="slim" onClick={() => alert('View all offers')}>
                            View All
                          </Button>
                          <Button variant="secondary" size="slim" onClick={() => alert('View analytics for offers')}>
                            Analytics
                          </Button>
                        </InlineStack>
                      </Box>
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

                </BlockStack>
              </Card>
            </Box>
          </InlineStack>
        </BlockStack>


        {/* Affiliate Program & Upcoming Features Section */}
        <InlineStack gap="200" wrap={false}>
          {/* Affiliate Program - 50% */}
          <Box width="100%" className={styles.equalBox}>
            <Card className={styles.affiliateCard}>
              <BlockStack gap="300">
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

              </BlockStack>
            </Card>
          </Box>

          {/* Upcoming Features - 50% */}
          <Box width="100%" className={styles.equalBox}>
            <Card className={styles.upcomingCard}>
              <BlockStack gap="300">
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
                    <Button variant="primary" size="slim" className={styles.affiliateButton}>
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

              </BlockStack>
            </Card>
          </Box>
        </InlineStack>

        {/* Creative Partners Section - Modern Layout */}
        <Box className={styles.partnersContainer}>
          <BlockStack gap="300">
            {/* Partners Header */}
            <InlineStack align="start" blockAlign="start" gap="200">
              <Box className={styles.partnersIcon}>
                <Text as="p" variant="headingLg">🚀</Text>
              </Box>
              <BlockStack gap="100" align="start">
                <Text as="h2" variant="headingLg" className={styles.partnersTitle}>
                  Power Your Store
                </Text>
                <Text as="p" variant="bodySm" className={styles.partnersSubtitle}>
                  Essential apps that supercharge your Moon Bundle experience
                </Text>
              </BlockStack>
            </InlineStack>

            {/* Partners Grid */}
            <Box className={styles.partnersGrid}>
              {/* Featured Partner - Large Card with Banner */}
              <Box className={styles.collageItem1}>
                <Card className={styles.featuredPartnerCard}>
                  <BlockStack gap="0">
                    {/* Banner Image */}
                    <Box className={styles.bannerContainer}>
                      <img 
                        src="https://moonbundle.beyondagency.store/assets/banniere-sav-B_ruKNTc.jpg" 
                        alt="Onially Customer Service Banner"
                        className={styles.bannerImage}
                      />
                    </Box>
                    
                    {/* Content Section */}
                    <Box padding="400">
                      <BlockStack gap="300">
                        <InlineStack gap="300" align="start" blockAlign="center">
                          <Box className={styles.partnerLogo}>
                            <Thumbnail
                              source="https://www.onially.com/cdn/shop/files/Logo_Onially_noir.png"
                  alt="Onially"
                              size="large"
                            />
                          </Box>
                          <BlockStack gap="200">
                            <InlineStack gap="200" align="start" blockAlign="center">
                              <Text as="h3" variant="headingLg" className={styles.partnerName}>
                                Onially
                              </Text>
                              <Badge tone="success" className={styles.featuredBadge}>Featured</Badge>
                            </InlineStack>
                            <Text as="p" variant="bodyMd" className={styles.partnerCategory}>
                              Customer Service Excellence
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodyLg" className={styles.partnerDescription}>
                  Professional customer service for e-commerce: brand and dropshipping. Complete management, virtual assistance, AI solutions.
                        </Text>
                        <InlineStack gap="200" wrap={true}>
                          <Box className={styles.featureTag}>
                            <Text as="p" variant="bodySm">🤖 AI-Powered</Text>
                          </Box>
                          <Box className={styles.featureTag}>
                            <Text as="p" variant="bodySm">📞 24/7 Support</Text>
                          </Box>
                          <Box className={styles.featureTag}>
                            <Text as="p" variant="bodySm">⚡ Fast Response</Text>
                          </Box>
                        </InlineStack>
                        <Box paddingBlockStart="200">
                          <Button variant="primary" size="slim" className={styles.partnerButton}>
                            Get Started
                          </Button>
                        </Box>
                      </BlockStack>
                    </Box>
                  </BlockStack>
                </Card>
              </Box>

              {/* Right Column - DECO and Chazify Stacked */}
              <Box className={styles.partnerItem2}>
                {/* DECO Card */}
                <Card className={styles.standardPartnerCard}>
                  <BlockStack gap="300">
                    <InlineStack align="space-between" blockAlign="start">
                      <BlockStack gap="200">
                        <InlineStack gap="200" align="start">
                          <Box className={styles.partnerLogoSmall}>
                            <Thumbnail
                              source="https://cdn.shopify.com/app-store/listing_images/13484bd181d58bce4fa70e4baa708e2f/icon/CJuBqcmj-IYDEAE=.jpeg"
                              alt="DECO"
                              size="medium"
                            />
                          </Box>
                          <BlockStack gap="100">
                            <Text as="h3" variant="headingMd" className={styles.partnerName}>
                              DECO
                            </Text>
                            <Text as="p" variant="bodySm" className={styles.partnerCategory}>
                              Visual Marketing
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodyMd" className={styles.partnerDescription}>
                  Boost sales with eye-catching badges, product labels & banner bars.
                        </Text>
                        <InlineStack gap="200" align="start">
                          <Box className={styles.ratingBox}>
                            <Text as="p" variant="bodyMd" fontWeight="bold" className={styles.stars}>
                              ⭐⭐⭐⭐⭐
                            </Text>
                            <Text as="p" variant="bodySm" tone="subdued">
                              4.9 (781)
                            </Text>
                          </Box>
                        </InlineStack>
                      </BlockStack>
                      <Button variant="secondary" size="slim" className={styles.partnerButton}>
                        Explore
                      </Button>
                    </InlineStack>
                  </BlockStack>
                </Card>

                {/* Chazify Card */}
                <Card className={styles.standardPartnerCard}>
                  <BlockStack gap="200">
                    <InlineStack align="space-between" blockAlign="start">
                      <BlockStack gap="200">
                        <InlineStack gap="200" align="start">
                          <Box className={styles.partnerLogoSmall}>
                            <Thumbnail
                              source="https://cdn.shopify.com/app-store/listing_images/503a9dd92c4f92c285315f35dd858797/icon/CJr3ysaQrIQDEAE=.jpeg"
                              alt="Chazify"
                              size="medium"
                            />
                          </Box>
                          <BlockStack gap="100">
                            <Text as="h3" variant="headingMd" className={styles.partnerName}>
                              Chazify
                            </Text>
                            <Text as="p" variant="bodySm" className={styles.partnerCategory}>
                              Reviews & Trust
                            </Text>
                          </BlockStack>
                        </InlineStack>
                        <Text as="p" variant="bodySm" className={styles.partnerDescription}>
                          Automate post-purchase reviews with customizable layouts.
                        </Text>
                      </BlockStack>
                      <Button variant="secondary" size="slim" className={styles.partnerButton}>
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
