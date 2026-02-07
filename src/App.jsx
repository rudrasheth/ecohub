import React, { useState, useEffect, useMemo } from 'react';
import {
  MantineProvider, Grid, Box, Title, Text, Group, Button, Container, SimpleGrid, Tabs, ScrollArea as MantineScrollArea,
  Modal, Stack, Divider, CopyButton, ActionIcon, Tooltip, Badge, RingProgress, Code, Loader
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Notifications, notifications } from '@mantine/notifications';
import { theme } from './theme';
import Leaderboard from './components/Leaderboard';
import CandidateCard from './components/CandidateCard';
import SkillHeatmap from './components/SkillHeatmap';
import candidateData from './data/candidates.json';
import { IconCpu, IconRefresh, IconUser, IconBook, IconDownload, IconCheck, IconLink, IconShare } from '@tabler/icons-react';
import '@mantine/core/styles.css';
import '@mantine/charts/styles.css';
import '@mantine/notifications/styles.css';
import { marked } from 'marked';

// Hardcoding prompts for display since importing .md in Vite requires config tweak sometimes
const PROMPTS_CONTENT = `
# HR Evaluation Prompts
// ... Content Truncated for brevity ...
## 1. Crisis Management: "The Conveyor Jam"
**Context:** Our facility processes 50 tons of plastic daily. A high-pressure hydraulic line bursts...
**Prompt:** "Walk me through your immediate actions in the first 5, 15, and 60 minutes..."

## 2. Sustainability Knowledge: "The Contamination Threshold"
**Context:** We are seeing a 15% rise in PVC contamination...
**Prompt:** "We need to lower the contamination rate without buying new equipment..."

## 3. Team Motivation: "The Graveyard Shift Morale"
**Context:** The 11 PM - 7 AM shift has had three minor accidents...
**Prompt:** "You are taking over leadership of this shift..."
`;

function App() {
  const [selectedId, setSelectedId] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [simulationLog, setSimulationLog] = useState([]);
  const [shareOpened, { open: openShare, close: closeShare }] = useDisclosure(false);

  useEffect(() => {
    // Simulate loading data or setting initial state
    setCandidates(candidateData);
    if (candidateData && candidateData.length > 0) {
      // Default to top candidate
      const sorted = [...candidateData].sort((a, b) => b.scores.overall - a.scores.overall);
      if (sorted.length > 0) {
        setSelectedId(sorted[0].id);
      }
    }
  }, []);

  const selectedCandidate = useMemo(() =>
    candidates.find(c => c.id === selectedId),
    [candidates, selectedId]
  );

  const runSimulation = (type) => {
    setSimulationLog([]); // Clear log

    const addLog = (msg, reliability, color = 'gray.3') => {
      setSimulationLog(prev => [...prev, {
        timestamp: new Date().toLocaleTimeString(),
        type: reliability,
        message: msg,
        color: color
      }]);
    };

    // Mock steps
    setTimeout(() => addLog(`INITIALIZING ${type.toUpperCase()}_PROTOCOL...`, 'SYSTEM'), 100);
    setTimeout(() => addLog(`INJECTING PROMPT SEQUENCE: "Evaluate response time and adherence to safety..."`, 'ACTION', 'blue.3'), 800);

    setTimeout(() => {
      let score = 0;
      if (selectedCandidate) {
        score = selectedCandidate.scores[type];
      }
      addLog(`ANALYZING CANDIDATE AUDIO STREAM...`, 'PROCESS', 'yellow.4');
    }, 1600);

    setTimeout(() => {
      if (selectedCandidate) {
        const score = selectedCandidate.scores[type];
        const result = score > 75 ? "PASS" : "REVIEW";
        addLog(`EVALUATION COMPLETE. SCORE: ${score}/100 [${result}]`, 'RESULT', score > 75 ? 'neon' : 'red.4');
        const snippet = selectedCandidate.ai_analysis ? selectedCandidate.ai_analysis.substring(0, 50) : "No data";
        addLog(`AI_NOTE: ${snippet}...`, 'NOTE', 'gray.5');
      }
    }, 2400);
  };

  const handleShare = (candidate) => {
    openShare();
  };

  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Notifications position="top-right" />
      <Box p="md" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <Box component="header" mb="md" className="glass-panel" py="xs" px="md">
          <Group justify="space-between">
            <Group gap="xs">
              <IconCpu color="var(--color-neon-green)" />
              <Title order={3} tt="uppercase" style={{ letterSpacing: '2px' }}>
                Neuro<span style={{ color: 'var(--color-neon-green)' }}>Recycle</span>
              </Title>
              <Text size="xs" c="dimmed" component="span" style={{ alignSelf: 'flex-end', marginBottom: 4 }}>
                v2.4.1 // PROD_LINE_MGR_SELECTION
              </Text>
            </Group>
            <Button variant="subtle" size="xs" leftSection={<IconRefresh size={14} />}>
              SYNC_DB
            </Button>
          </Group>
        </Box>

        {/* Mission Control Stats Ribbon */}
        <SimpleGrid cols={{ base: 2, md: 4 }} spacing="md" mb="xl">
          <Box p="xs" className="glass-panel" style={{ borderLeft: '4px solid var(--color-neon-green)' }}>
            <Group gap="xs">
              <IconUser size={18} color="gray" />
              <Text size="xs" c="dimmed" tt="uppercase">Total Candidates</Text>
            </Group>
            <Text size="xl" fw={700} c="white">{candidates.length}</Text>
          </Box>
          <Box p="xs" className="glass-panel" style={{ borderLeft: '4px solid #2196F3' }}>
            <Group gap="xs">
              <IconCpu size={18} color="gray" />
              <Text size="xs" c="dimmed" tt="uppercase">System Load</Text>
            </Group>
            <Text size="xl" fw={700} c="white">OPTIMAL</Text>
          </Box>
          <Box p="xs" className="glass-panel" style={{ borderLeft: '4px solid #FF5722' }}>
            <Group gap="xs">
              <IconBook size={18} color="gray" />
              <Text size="xs" c="dimmed" tt="uppercase">Active Protocols</Text>
            </Group>
            <Text size="xl" fw={700} c="white">3</Text>
          </Box>
          <Box p="xs" className="glass-panel" style={{ borderLeft: '4px solid #FFC107' }}>
            <Group gap="xs">
              <IconRefresh size={18} color="gray" />
              <Text size="xs" c="dimmed" tt="uppercase">Avg Eval Time</Text>
            </Group>
            <Text size="xl" fw={700} c="white">1.2s</Text>
          </Box>
        </SimpleGrid>

        {/* Bento Grid Layout */}
        <Grid gutter="xl" style={{ flex: 1 }}>

          {/* Left: Leaderboard (List) */}
          <Grid.Col span={{ base: 12, md: 4, lg: 3 }} style={{ display: 'flex' }}>
            <Leaderboard
              candidates={candidates}
              selectedId={selectedId}
              onSelect={(c) => setSelectedId(c.id)}
            />
          </Grid.Col>

          {/* Right: Detail View with Tabs */}
          <Grid.Col span={{ base: 12, md: 8, lg: 9 }}>
            <Tabs defaultValue="profile" variant="outline" keepMounted={false} color="neon">
              <Tabs.List mb="md">
                <Tabs.Tab value="profile" leftSection={<IconUser size={14} />}>CANDIDATE_DATA</Tabs.Tab>
                <Tabs.Tab value="protocols" leftSection={<IconBook size={14} />}>EVALUATION_PROTOCOLS</Tabs.Tab>
              </Tabs.List>

              <Tabs.Panel value="profile">
                <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="md" style={{ height: '100%' }}>

                  {/* Hero Card */}
                  <Box style={{ gridRow: 'span 2' }}>
                    <CandidateCard
                      candidate={selectedCandidate}
                      onShare={handleShare}
                    />
                  </Box>

                  {/* Stats / Heatmap */}
                  <Box style={{ minHeight: 350 }}>
                    <SkillHeatmap candidate={selectedCandidate} />
                  </Box>

                  {/* AI Analysis / Console Log */}
                  <Box className="glass-panel" p="md" style={{ minHeight: 0, flex: 1, fontFamily: 'monospace' }}>
                    <Text size="xs" c="dimmed" mb="xs">AI_EVALUATION_LOG</Text>
                    {selectedCandidate ? (
                      <>
                        <Text size="sm" c="gray.4" lh={1.6} fw={600}>
                          {`> TARGET: ${selectedCandidate.name.toUpperCase()}`}
                          <br />
                          {`> ID: ${selectedCandidate.id.split('-')[0]}`}
                        </Text>
                        <Text size="sm" c="neon.4" mt="xs" style={{ whiteSpace: 'pre-wrap' }}>
                          {`> ASSESSMENT_PACKET_RECEIVED: `}
                          <span style={{ color: '#E0E6ED' }}>{selectedCandidate.ai_analysis}</span>
                        </Text>
                        <br />
                        <Text size="sm" c="dimmed">
                          {`> CALCULATING PROBABILITY...`}
                        </Text>
                        <Text size="md" tt="uppercase" mt="xs" fw={700} style={{ color: selectedCandidate.scores.overall > 85 ? 'var(--color-neon-green)' : '#FF5722' }}>
                          {`> HIRING RECOMMENDATION: ${selectedCandidate.scores.overall > 85 ? 'STRONG HIRE' : 'REVIEW REQUIRED'}`}
                        </Text>
                      </>
                    ) : (
                      <Text size="sm" c="dimmed">{`> AWAITING SELECTION...`}</Text>
                    )}
                  </Box>
                </SimpleGrid>
              </Tabs.Panel>

              <Tabs.Panel value="protocols">
                <Grid h={600} gutter="md" mt="md">
                  <Grid.Col span={4}>
                    <Box className="glass-panel" p="md" h="100%">
                      <Title order={4} c="neon.4" mb="lg">RUN_PROTOCOL</Title>
                      <Box style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Button
                          variant="light" color="red" fullWidth
                          justify="space-between"
                          rightSection={<Text size="xs" opacity={0.5}>CRITICAL</Text>}
                          onClick={() => runSimulation('crisis')}
                        >
                          1. CRISIS_MGMT
                        </Button>
                        <Button
                          variant="light" color="green" fullWidth
                          justify="space-between"
                          rightSection={<Text size="xs" opacity={0.5}>ECO_STD</Text>}
                          onClick={() => runSimulation('sustainability')}
                        >
                          2. SUSTAINABILITY
                        </Button>
                        <Button
                          variant="light" color="blue" fullWidth
                          justify="space-between"
                          rightSection={<Text size="xs" opacity={0.5}>LEADERSHIP</Text>}
                          onClick={() => runSimulation('motivation')}
                        >
                          3. TEAM_MOTIVATION
                        </Button>
                      </Box>

                      <Box mt="xl" p="sm" style={{ border: '1px dashed #333', borderRadius: 4 }}>
                        <Text size="xs" c="dimmed" mb={4}>SELECTED_PROTOCOL_CONTEXT:</Text>
                        <Text size="sm" c="gray.3" lh={1.4}>
                          Select a protocol to inject the standardized prompt into the candidate's assessment module. AI will evaluate the response in real-time.
                        </Text>
                      </Box>
                    </Box>
                  </Grid.Col>
                  <Grid.Col span={8}>
                    <Box className="glass-panel" p="md" h="100%" component={MantineScrollArea} bg="#0d1117">
                      <Title order={5} c="dimmed" mb="sm" ff="monospace"> {'>'} INTERACTIVE_EVALUATION_TERMINAL_</Title>
                      {simulationLog.length === 0 && (
                        <Text c="dimmed" size="sm" style={{ fontStyle: 'italic', opacity: 0.5 }}>
                          {'>'} SYSTEM_IDLE. AWAITING PROTOCOL INITIATION...
                        </Text>
                      )}
                      {simulationLog.map((log, index) => (
                        <Box key={index} mb="xs" style={{ borderBottom: '1px solid #1c2128', paddingBottom: 4 }}>
                          <Text size="xs" c="dimmed" tt="uppercase">{log.timestamp} // {log.type}</Text>
                          <Text size="sm" c={log.color || 'gray.3'} ff="monospace" style={{ whiteSpace: 'pre-wrap' }}>{log.message}</Text>
                        </Box>
                      ))}
                    </Box>
                  </Grid.Col>
                </Grid>
              </Tabs.Panel>
            </Tabs>
          </Grid.Col>
        </Grid>

        {/* System Footer Ticker */}
        <Box mt="lg" py="xs" px="md" style={{ borderTop: '1px solid #333', backgroundColor: '#0B110D', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Group gap="xl">
            <Text size="xs" c="dimmed" ff="monospace">SYSTEM_STATUS: <span style={{ color: 'var(--color-neon-green)' }}>ONLINE</span></Text>
            <Text size="xs" c="dimmed" ff="monospace">UPTIME: 14:02:44</Text>
            <Text size="xs" c="dimmed" ff="monospace">ENCRYPTION: AES-256</Text>
          </Group>
          <Text size="xs" c="dimmed" ff="monospace" style={{ opacity: 0.5 }}>ECOSELECT_CORP // INT_ONLY</Text>
        </Box>

      </Box>

      {/* Share/Export Modal */}
      <Modal
        opened={shareOpened}
        onClose={closeShare}
        title="EXPORT CANDIDATE DOSSIER"
        centered
        size="lg"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
        styles={{
          header: { backgroundColor: 'var(--color-bg-dark)', borderBottom: '1px solid #333' },
          body: { backgroundColor: 'var(--color-bg-dark)' },
          title: { fontFamily: 'monospace', color: 'var(--color-neon-green)' }
        }}
      >
        {selectedCandidate && (
          <Stack>
            <Grid>
              <Grid.Col span={4}>
                <Box
                  w="100%" h={120}
                  style={{
                    backgroundImage: `url(${selectedCandidate.photo})`,
                    backgroundSize: 'cover',
                    borderRadius: 8,
                    border: '1px solid #555'
                  }}
                />
              </Grid.Col>
              <Grid.Col span={8}>
                <Title order={3} c="white">{selectedCandidate.name}</Title>
                <Text c="dimmed" size="sm" mb="xs">ID: {selectedCandidate.id}</Text>
                <Group gap="xs">
                  <Badge color={selectedCandidate.scores.overall > 85 ? 'neon' : 'gray'}>SCORE: {selectedCandidate.scores.overall}</Badge>
                  <Badge variant="outline">EXP: {selectedCandidate.experience_years}Y</Badge>
                </Group>
              </Grid.Col>
            </Grid>

            <Divider label="EXPORT OPTIONS" labelPosition="center" color="dark.4" />

            <Box p="md" bg="dark.6" style={{ borderRadius: 8, border: '1px solid #333' }}>
              <Text size="sm" c="dimmed" mb={4}>SECURE_LINK:</Text>
              <Code block color="dark" style={{ overflow: 'hidden' }}>
                {`https://ecoselect.gov/secure/view/${selectedCandidate.id.split('-')[0]}`}
              </Code>
              <Group mt="sm" justify="flex-end">
                <CopyButton value={`https://ecoselect.gov/secure/view/${selectedCandidate.id}`} timeout={2000}>
                  {({ copied, copy }) => (
                    <Button color={copied ? 'teal' : 'gray'} onClick={copy} size="xs" variant="light" leftSection={copied ? <IconCheck size={16} /> : <IconLink size={16} />} >
                      {copied ? 'COPIED' : 'COPY LINK'}
                    </Button>
                  )}
                </CopyButton>
              </Group>
            </Box>

            <Button fullWidth leftSection={<IconDownload size={18} />} color="neon" onClick={() => { notifications.show({ title: 'DOWNLOADING...', message: 'Encrypted dossier saved locally.', color: 'blue' }); closeShare(); }}>
              DOWNLOAD PDF REPORT
            </Button>
          </Stack>
        )}
      </Modal>

    </MantineProvider>
  );
}

export default App;
