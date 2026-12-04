import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

class EvSwitch extends StatelessWidget {
  final bool value;
  final ValueChanged<bool> onChanged;

  const EvSwitch({super.key, required this.value, required this.onChanged});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;
    return Switch(
      value: value,
      onChanged: onChanged,
      activeTrackColor: theme.primary,
      activeColor: theme.primaryForeground,
    );
  }
}

class EvProgress extends StatelessWidget {
  final double value; // 0.0 to 1.0

  const EvProgress({super.key, required this.value});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;
    return ClipRRect(
      borderRadius: BorderRadius.circular(9999),
      child: LinearProgressIndicator(
        value: value.clamp(0.0, 1.0),
        minHeight: 8,
        backgroundColor: theme.secondary,
        valueColor: AlwaysStoppedAnimation<Color>(theme.primary),
      ),
    );
  }
}
