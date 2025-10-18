import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Container } from '@/components/Container';
import { Heading } from '@/components/Heading';
import { Icon } from '@/components/Icon';
import { Link } from '@/components/Link';
import { Section } from '@/components/Section';
import { Text } from '@/components/Text';

function App() {
  return (
    <div className="bg-canvas text-content">
      <Section variant="transparent" padding="lg">
        <Container size="lg">
          <div className="flex flex-col gap-xl">
            <div className="flex flex-col gap-sm">
              <Heading as="h1" size="4xl">
                Dark UI foundation
              </Heading>
              <Text size="lg" tone="muted">
                A compact preview of the core primitives that power the design system. Explore states and tokens in Storybook for the complete
                documentation experience.
              </Text>
              <div className="flex flex-wrap items-center gap-sm">
                <Button variant="primary">Get started</Button>
                <Button variant="secondary">Secondary action</Button>
                <Button variant="ghost" icon={<Icon name="arrow-right" aria-hidden />} iconPosition="trailing">
                  Ghost
                </Button>
                <Link href="#" variant="contrast" underline="always">
                  View Storybook
                </Link>
              </div>
            </div>

            <div className="grid gap-md md:grid-cols-3">
              <Card>
                <Icon name="sparkle" tone="accent" />
                <Heading as="h2" size="lg">
                  Tokens first
                </Heading>
                <Text tone="muted">
                  All primitives are grounded in semantic design tokens that respect accessibility and AA contrast in dark environments.
                </Text>
              </Card>
              <Card>
                <Icon name="check" tone="success" />
                <Heading as="h2" size="lg">
                  Accessible focus
                </Heading>
                <Text tone="muted">
                  Default focus states are vivid and consistent, making keyboard and assistive technology usage frictionless.
                </Text>
              </Card>
              <Card>
                <Icon name="info" tone="info" />
                <Heading as="h2" size="lg">
                  Documented primitives
                </Heading>
                <Text tone="muted">
                  Buttons, links, typography, cards, and layout primitives are documented in Storybook with controls and usage guidance.
                </Text>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}

export default App;
