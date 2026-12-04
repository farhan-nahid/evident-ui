import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

class EvInput extends StatelessWidget {
  final TextEditingController? controller;
  final String? placeholder;
  final bool obscureText;
  final ValueChanged<String>? onChanged;

  const EvInput({
    super.key,
    this.controller,
    this.placeholder,
    this.obscureText = false,
    this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;

    return SizedBox(
      height: 36,
      child: TextField(
        controller: controller,
        obscureText: obscureText,
        onChanged: onChanged,
        style: TextStyle(color: theme.foreground, fontSize: 14),
        decoration: InputDecoration(
          hintText: placeholder,
          hintStyle: TextStyle(color: theme.mutedForeground, fontSize: 14),
          contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(EvidentRadius.md),
            borderSide: BorderSide(color: theme.input),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(EvidentRadius.md),
            borderSide: BorderSide(color: theme.ring, width: 1.5),
          ),
        ),
      ),
    );
  }
}
