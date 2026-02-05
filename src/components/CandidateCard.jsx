import React from 'react';
import { Card, Text, Group, Badge, Button, Stack, ThemeIcon, Box, SimpleGrid, RingProgress, Title } from '@mantine/core';
import { IconShare, IconCpu, IconLeaf, IconTrendingUp } from '@tabler/icons-react';

const CandidateCard = ({ candidate, onShare }) => {
    if (!candidate) return <Text c="dimmed">Select a candidate to view details</Text>;

    return (
        <Card className="glass-panel" p="lg" style={{ height: '100%', backgroundColor: 'rgba(30,35,33,0.7)', border: '1px solid rgba(255,255,255,0.1)' }}>

            {/* Header Section */}
            <Group justify="space-between" mb="xl">
                <Badge variant="light" color="gray" size="lg" radius="md">ID: {candidate.id.split('-')[0]}</Badge>
                <Group gap={8}>
                    <IconCpu size={16} color="#00FF9D" />
                    <Text size="xs" fw={700} c="dimmed" tt="uppercase">AI_ASSESSED</Text>
                </Group>
            </Group>

            <Stack gap="xl">

                {/* Profile Header */}
                <Group align="center" wrap="nowrap">
                    <Box
                        style={{
                            width: 80, height: 80,
                            borderRadius: '50%', // Circle for professional look
                            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                            backgroundImage: `url(${candidate.photo})`,
                            backgroundSize: 'cover',
                            border: '2px solid rgba(255,255,255,0.1)'
                        }}
                    />
                    <Box>
                        <Title order={3} c="white" style={{ letterSpacing: '0.5px' }}>
                            {candidate.name}
                        </Title>
                        <Text size="sm" c="dimmed" mb={4}>
                            {candidate.experience_years} Years Experience • {candidate.location || 'Remote'}
                        </Text>
                        <Text size="xs" c="iris.3">
                            {candidate.email}
                        </Text>
                    </Box>
                </Group>

                {/* Professional Bio */}
                <Text size="sm" c="gray.3" lh={1.6}>
                    {candidate.bio}
                </Text>

                {/* KPI Metrics */}
                <SimpleGrid cols={3} spacing="md">
                    <Box p="sm" bg="rgba(255,255,255,0.03)" style={{ borderRadius: 8, textAlign: 'center' }}>
                        <Text size="xs" fw={700} c="dimmed" mb={4}>CRISIS</Text>
                        <RingProgress
                            size={60}
                            thickness={4}
                            roundCaps
                            sections={[{ value: candidate.scores.crisis, color: candidate.scores.crisis > 80 ? 'red' : 'gray' }]}
                            label={<Text size="xs" ta="center" fw={700}>{candidate.scores.crisis}</Text>}
                            style={{ margin: '0 auto' }}
                        />
                    </Box>
                    <Box p="sm" bg="rgba(255,255,255,0.03)" style={{ borderRadius: 8, textAlign: 'center' }}>
                        <Text size="xs" fw={700} c="dimmed" mb={4}>SUSTAINABILITY</Text>
                        <RingProgress
                            size={60}
                            thickness={4}
                            roundCaps
                            sections={[{ value: candidate.scores.sustainability, color: 'teal' }]}
                            label={<Text size="xs" ta="center" fw={700}>{candidate.scores.sustainability}</Text>}
                            style={{ margin: '0 auto' }}
                        />
                    </Box>
                    <Box p="sm" bg="rgba(255,255,255,0.03)" style={{ borderRadius: 8, textAlign: 'center' }}>
                        <Text size="xs" fw={700} c="dimmed" mb={4}>MOTIVATION</Text>
                        <RingProgress
                            size={60}
                            thickness={4}
                            roundCaps
                            sections={[{ value: candidate.scores.motivation, color: 'blue' }]}
                            label={<Text size="xs" ta="center" fw={700}>{candidate.scores.motivation}</Text>}
                            style={{ margin: '0 auto' }}
                        />
                    </Box>
                </SimpleGrid>

                {/* Skills */}
                <Box>
                    <Text size="xs" fw={700} c="dimmed" mb="sm" tt="uppercase">Core Competencies</Text>
                    <Group gap="xs">
                        {candidate.skills.slice(0, 5).map(skill => (
                            <Badge key={skill} variant="outline" color="gray" radius="sm" style={{ textTransform: 'none' }}>
                                {skill}
                            </Badge>
                        ))}
                    </Group>
                </Box>

                <Button
                    leftSection={<IconShare size={16} />}
                    fullWidth
                    mt="auto"
                    onClick={() => onShare(candidate)}
                    variant="filled"
                    color="teal"
                    radius="md"
                    style={{ backgroundColor: 'var(--color-neon-green)', color: '#000', fontWeight: 600 }}
                >
                    Share Profile
                </Button>
            </Stack>
        </Card>
    );
};

export default CandidateCard;
