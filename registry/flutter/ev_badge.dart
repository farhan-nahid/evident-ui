import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

enum EvBadgeVariant { primary, secondary, outline, destructive }

class EvBadge extends StatelessWidget {
  final String label;
  final EvBadgeVariant variant;

  const EvBadge({
    super.key,
    required this.label,
    this.variant = EvBadgeVariant.primary,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;

    Color bg;
    Color fg;
    Color border = Colors.transparent;

    switch (variant) {
      case EvBadgeVariant.primary:
        bg = theme.primary;
        fg = theme.primaryForeground;
        break;
      case EvBadgeVariant.secondary:
        bg = theme.secondary;
        fg = theme.secondaryForeground;
        break;
      case EvBadgeVariant.outline:
        bg = Colors.transparent;
        fg = theme.foreground;
        border = theme.border;
        break;
      case EvBadgeVariant.destructive:
        bg = theme.destructive;
        fg = theme.destructiveForeground;
        break;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 2),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(9999),
        border: Border.all(color: border),
      ),
      child: Text(
        label,
        style: TextStyle(color: fg, fontSize: 12, fontWeight: FontWeight.w600),
      ),
    );
  }
}
