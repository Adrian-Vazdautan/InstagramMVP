import { 
  Grid, 
  Title, 
  Text, 
  Button, 
  Stack, 
  Center, 
  Box, 
  Avatar, 
  Image, 
  Container 
} from '@mantine/core';
import { IconSettings, IconBrandMeta } from '@tabler/icons-react';

export function InstagramLanding() {
  return (
    <Box style={{ height: '100vh', display: 'flex', flexDirection: 'column', paddingTop: 200 }}>
      <Grid gutter={0} style={{ flex: 1 }}>
        {/* Левая часть: Промо-коллаж */}
        <Grid.Col span={{ base: 12, md: 6 }} bg="#fff">
          <Center h="100%" p="xl">
            <Stack align="center" gap="xl">
              <Box w={40} h={40} mb="xl">
                 <Image src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" />
              </Box>
              
              <Title order={1} size={42} fw={700} ta="center" style={{ maxWidth: 500 }}>
                See everyday moments from your <span style={{ color: '#FF3040' }}>close friends.</span>
              </Title>

              {/* Здесь можно вставить картинку с коллажем сторис */}
              <Box mt={40} style={{ position: 'relative' }}>
                 <Image 
                   src="https://static.cdninstagram.com/rsrc.php/v3/yS/r/864_v0D6q_5.png" 
                   alt="Stories" 
                   maw={400}
                 />
              </Box>
            </Stack>
          </Center>
        </Grid.Col>

        {/* Правая часть: Форма входа */}
        <Grid.Col span={{ base: 12, md: 6 }} style={{ borderLeft: '1px solid #eee' }}>
          <Center h="100%">
            <Stack align="center" gap="lg" w="100%" maw={350}>
              <Box style={{ alignSelf: 'flex-end' }}>
                <IconSettings color="gray" size={24} style={{ cursor: 'pointer' }} />
              </Box>

              <Avatar 
                src="https://avatars.githubusercontent.com/u/127161821?v=4" // Твое фото из GitHub или заглушка
                size={150} 
                radius={100} 
                mb="xs"
              />

              <Text fw={700} size="xl">cristi.vazdautan</Text>

              <Button fullWidth radius="md" size="md" color="blue">
                Continue
              </Button>
              
              <Button fullWidth variant="outline" color="gray" radius="md" size="md">
                Use another profile
              </Button>

              <Button fullWidth variant="outline" color="blue" radius="md" size="md" mt={40}>
                Create new account
              </Button>

              <Stack align="center" gap={4} mt="xl">
                <IconBrandMeta size={16} color="gray" />
                <Text size="xs" c="dimmed" fw={700}>Meta</Text>
              </Stack>
            </Stack>
          </Center>
        </Grid.Col>
      </Grid>

      {/* Футер */}
      <Box p="md" bg="#fff">
        <Center>
          <Text size="xs" c="dimmed" ta="center">
            Meta About Blog Jobs Help API Privacy Terms Locations Popular Instagram Lite Meta AI Threads Contact uploading and non-users Meta Verified
          </Text>
        </Center>
        <Center mt={10}>
          <Text size="xs" c="dimmed">English (UK) © 2026 Instagram from Meta</Text>
        </Center>
      </Box>
    </Box>
  );
}