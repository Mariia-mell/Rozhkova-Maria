import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStatusConfig } from '../../utils/statusConfig';

export const StatusBadge = ({ status, style }) => {
  const { label, backgroundColor, textColor } = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor }, style]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});

export default StatusBadge;
