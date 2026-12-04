import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

class EvAlert extends StatelessWidget {
  final String title;
  final String description;
  final bool destructive;

  const EvAlert({
    super.key,
    required this.title,
    required this.description,
    this.destructive = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;
    final borderColor = destructive ? theme.destructive : theme.border;
    final titleColor = destructive ? theme.destructive : theme.foreground;

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.background,
        borderRadius: BorderRadius.circular(EvidentRadius.lg),
        border: Border.all(color: borderColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: TextStyle(fontWeight: FontWeight.w600, fontSize: 14, color: titleColor)),
          const SizedBox(height: 4),
          Text(description, style: TextStyle(fontSize: 13, color: theme.mutedForeground)),
        ],
      ),
    );
  }
}
