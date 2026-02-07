import React, { useState } from 'react';
import { Table, ScrollArea, Avatar, Text, Group, Box, TextInput, UnstyledButton } from '@mantine/core';
import { motion } from 'framer-motion';
import { IconSearch, IconChevronDown, IconChevronUp } from '@tabler/icons-react';

const Leaderboard = ({ candidates, onSelect, selectedId }) => {
    const [search, setSearch] = useState('');
    const [sortOrder, setSortOrder] = useState('desc'); // 'desc' or 'asc'

    // Filter and Sort
    const filteredAndSorted = [...candidates]
        .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => {
            return sortOrder === 'desc'
                ? b.scores.overall - a.scores.overall
                : a.scores.overall - b.scores.overall;
        });

    return (
        <Box className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header with Search */}
            <Box p="md" style={{ borderBottom: '1px solid var(--color-glass-border)' }}>
                <Text size="lg" fw={700} tt="uppercase" mb="xs" className="glow-text">
            /// TOP CANDIDATE INDEX
                </Text>
                <TextInput
                    placeholder="SEARCH PROTOCOL..."
                    leftSection={<IconSearch size={14} />}
                    variant="filled"
                    radius="md"
                    styles={{ input: { backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid #333' } }}
                    value={search}
                    onChange={(e) => setSearch(e.currentTarget.value)}
                />
            </Box>

            {/* Table Area */}
            <ScrollArea style={{ flex: 1 }} type="auto">
                <Table verticalSpacing="sm" stickyHeader highlightOnHover>
                    <Table.Thead style={{ backgroundColor: '#0B110D' }}>
                        <Table.Tr>
                            <Table.Th style={{ color: '#888', fontSize: '12px' }}>RANK</Table.Th>
                            <Table.Th style={{ color: '#888', fontSize: '12px' }}>OPERATIVE</Table.Th>
                            <Table.Th style={{ textAlign: 'right' }}>
                                <UnstyledButton onClick={() => setSortOrder(o => o === 'desc' ? 'asc' : 'desc')}>
                                    <Group gap={2} justify="flex-end">
                                        <Text size="xs" fw={700} c="dimmed">SCORE</Text>
                                        {sortOrder === 'desc' ? <IconChevronDown size={12} /> : <IconChevronUp size={12} />}
                                    </Group>
                                </UnstyledButton>
                            </Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {filteredAndSorted.map((candidate, index) => (
                            <motion.tr
                                key={candidate.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.02 }}
                                onClick={() => onSelect(candidate)}
                                style={{
                                    backgroundColor: selectedId === candidate.id ? 'rgba(185, 248, 48, 0.1)' : 'transparent', // Uses Volt Green alpha
                                    cursor: 'pointer',
                                    borderLeft: selectedId === candidate.id ? '3px solid var(--color-neon-green)' : '3px solid transparent',
                                }}
                            >
                                <Table.Td style={{ width: 50, textAlign: 'center', fontFamily: 'monospace', color: '#555', fontWeight: 700 }}>
                                    {String(index + 1).padStart(2, '0')}
                                </Table.Td>
                                <Table.Td>
                                    <Group gap="sm">
                                        <Avatar
                                            size={32}
                                            src={candidate.photo}
                                            radius="xl"
                                            style={{
                                                border: selectedId === candidate.id ? '1px solid var(--color-neon-green)' : '1px solid #333',
                                                filter: selectedId === candidate.id ? 'none' : 'grayscale(80%)'
                                            }}
                                        />
                                        <Box>
                                            <Text size="sm" fw={600} c="gray.1">{candidate.name}</Text>
                                        </Box>
                                    </Group>
                                </Table.Td>
                                <Table.Td style={{ textAlign: 'right' }}>
                                    <Text fw={700} ff="monospace" c={candidate.scores.overall > 90 ? "neon.5" : "gray.4"}>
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
