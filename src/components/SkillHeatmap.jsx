import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Box, Text } from '@mantine/core';

const SkillHeatmap = ({ candidate }) => {
    if (!candidate) return null;

    const data = [
        { subject: 'Crisis', A: candidate.scores.crisis, fullMark: 100 },
        { subject: 'Sustain.', A: candidate.scores.sustainability, fullMark: 100 },
        { subject: 'Motivation', A: candidate.scores.motivation, fullMark: 100 },
        { subject: 'Tech', A: candidate.experience_years * 5, fullMark: 100 }, // Mock metric
        { subject: 'Lead.', A: (candidate.scores.crisis + candidate.scores.motivation) / 2, fullMark: 100 },
        { subject: 'Safety', A: 85, fullMark: 100 }, // Mock
    ];

    return (
        <Box className="glass-panel" p="md" style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Text size="sm" tt="uppercase" c="dimmed" mb="md" style={{ letterSpacing: '2px', alignSelf: 'flex-start' }}>
        // Metric Visualization
            </Text>

            <Box style={{ width: '100%', height: 300, position: 'relative' }}>
                {/* Holographic background effect */}
                <div style={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                    width: '80%', height: '80%',
                    background: 'radial-gradient(circle, rgba(0,255,157,0.1) 0%, transparent 70%)',
                    zIndex: 0
                }} />

                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid stroke="#333" strokeDasharray="3 3" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12, fontFamily: 'IBM Plex Mono' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name={candidate.name}
                            dataKey="A"
                            stroke="#00FF9D"
                            strokeWidth={2}
                            fill="#00FF9D"
                            fillOpacity={0.3}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', color: '#fff', fontFamily: 'IBM Plex Mono' }}
                            itemStyle={{ color: '#00FF9D' }}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </Box>

            <Text size="xs" c="green.9" mt="auto" style={{ fontFamily: 'monospace' }}>
                SYSTEM_STATUS: OPTIMAL_METRICS_DETECTED
            </Text>
        </Box>
    );
};

export default SkillHeatmap;
