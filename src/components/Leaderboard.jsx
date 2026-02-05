import React from 'react';
import { Table, ScrollArea, Avatar, Text, Group, Box } from '@mantine/core';
import { motion } from 'framer-motion';

const Leaderboard = ({ candidates, onSelect, selectedId }) => {
    // Sort by overall score
    const sorted = [...candidates].sort((a, b) => b.scores.overall - a.scores.overall);

    return (
        <Box className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box p="md" style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                <Text size="lg" fw={700} tt="uppercase" className="glow-text">
            /// TOP CANDIDATE INDEX
                </Text>
            </Box>
            <ScrollArea style={{ flex: 1 }} type="scroll">
                <Table verticalSpacing="sm" highlightOnHover={false}>

                    <Table.Tbody>
                        {sorted.map((candidate, index) => (
                            <motion.tr
                                key={candidate.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => onSelect(candidate)}
                                style={{
                                    backgroundColor: selectedId === candidate.id ? 'rgba(0, 255, 157, 0.1)' : 'transparent',
                                    borderLeft: selectedId === candidate.id ? '2px solid var(--color-neon-green)' : '2px solid transparent',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <Table.Td style={{ width: 40, textAlign: 'center', fontFamily: 'monospace', color: '#666' }}>
                                    {String(index + 1).padStart(2, '0')}
                                </Table.Td>
                                <Table.Td>
                                    <Group gap="sm">
                                        <Avatar size={30} src={candidate.photo} radius={0} style={{ filter: 'grayscale(100%)', border: '1px solid #333' }} />
                                        <Box>
                                            <Text size="sm" fw={600} c="gray.1" style={{ letterSpacing: '0.5px' }}>{candidate.name}</Text>
                                            <Text size="xs" c="dimmed" style={{ fontSize: '10px' }}>ID: {candidate.id.slice(0, 6)}</Text>
                                        </Box>
                                    </Group>
                                </Table.Td>
                                <Table.Td style={{ textAlign: 'right' }}>
                                    <Text fw={700} ff="monospace" c={index < 3 ? "neon.5" : "gray.4"}>
                                        {candidate.scores.overall.toFixed(1)}
                                    </Text>
                                </Table.Td>
                            </motion.tr>
                        ))}
                    </Table.Tbody>
                </Table>
            </ScrollArea>
        </Box>
    );
};

export default Leaderboard;
