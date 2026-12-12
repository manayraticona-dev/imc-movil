import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Footer() {
	return <View style={styles.footer} />;
}

const styles = StyleSheet.create({
	footer: {
		height: 32,
		width: '100%',
		flexShrink: 0,
	},
});
